import { useState, useEffect, useRef } from 'react';

import { engineTypeIconPaths } from '../utils/engineTypeIconPath';
import { getStoredValue, setStoredValue } from '../utils/localDate';
import EngineSelector from './EngineSelector';
import Spinner from './Spinner'
import { useNavigate } from 'react-router-dom';

import hoverPlaySoundButton from '../assets/play-sound-2.svg'
import defaultPlaySoundButton from '../assets/play-sound-1.svg'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const DEFAULT_VOLUME = 0.5;
const VOLUME_STORAGE_KEY = "audioVolume";

function GameScreen({ onEndGame, onLoadError, gamemode }) {

    const hasfetched = useRef(false);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [currentlySelectedEngineType, setCurrentlySelectedEngineType] = useState(null);
    const [isDisabledSubmitBtn, setIsDisabledSubmitBtn] = useState(true);
    const [result, setResult] = useState(null);

    const [isHoveredPlaySoundButton, setIsHoveredPlaySoundButton] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const [clipToGuess, setClipToGuess] = useState(null);
    const audioObj = useRef(null);
    const [volume, setVolume] = useState(() => {
        const storedVolume = Number(getStoredValue(VOLUME_STORAGE_KEY, String(DEFAULT_VOLUME)));
        return Number.isFinite(storedVolume)
            ? Math.min(1, Math.max(0, storedVolume))
            : DEFAULT_VOLUME;
    });
    const volumeRef = useRef(volume);

    function timeout(delay) {
        return new Promise(res => setTimeout(res, delay));
    }

    function getRandomInt(min = 1000, max = 2000) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
        // The maximum is inclusive and the minimum is inclusive
    }


    useEffect(() => {
        if (hasfetched.current) return;
        hasfetched.current = true;

        async function fetchClipToGuess() {
            setLoading(true);
            try {
                const response = await fetch(`${API_BASE_URL}/api/clips/${gamemode}`)
                if (response.ok) {
                    const data = await response.json();
                    setClipToGuess(data);
                    console.log("Successful fetch.");

                    await timeout(getRandomInt());
                    setLoading(false)
                } else {
                    setLoading(false)
                    console.error("Something went wrong. Redirecting to main page.");
                    onLoadError?.();
                    navigate("/", {
                        replace: true,
                        state: { error: "Could not load the requested item." }
                    })
                }
            } catch (error) {
                setLoading(false)
                console.error(error.message);
                onLoadError?.();
                navigate("/", {
                    replace: true,
                    state: { error: "Could not load the requested item." }
                })
            }
        }
        fetchClipToGuess();
    }, [])


    useEffect(() => {
        if (currentlySelectedEngineType) {
            setIsDisabledSubmitBtn(false);
        }
    }, [currentlySelectedEngineType])

    useEffect(() => {
        if (!clipToGuess) return undefined;

        const audio = new Audio(`${API_BASE_URL}/api/clips/${clipToGuess.id}/audio`);
        audio.volume = volumeRef.current;
        audioObj.current = audio;

        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);
        const handleEnded = () => setIsPlaying(false);
        const stopWhenHidden = () => {
            if (document.hidden) {
                audio.pause();
                audio.currentTime = 0;
            }
        };

        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('ended', handleEnded);
        document.addEventListener('visibilitychange', stopWhenHidden);

        if (document.hidden) stopWhenHidden();

        return () => {
            document.removeEventListener('visibilitychange', stopWhenHidden);
            audio.pause();
            audio.currentTime = 0;
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('ended', handleEnded);

            if (audioObj.current === audio) {
                audioObj.current = null;
            }
        };
    }, [clipToGuess])

    function handleVolumeChange(event) {
        const nextVolume = Number(event.target.value);
        volumeRef.current = nextVolume;
        setVolume(nextVolume);
        setStoredValue(VOLUME_STORAGE_KEY, String(nextVolume));

        if (audioObj.current) {
            audioObj.current.volume = nextVolume;
        }
    }

    function handleSelected(selectedType) {
        setIsDisabledSubmitBtn(true);
        setCurrentlySelectedEngineType(selectedType);
    }

    function playAudio() {
        const audio = audioObj.current;
        if (!audio) return;

        if (!audio.paused && !audio.ended) {
            stopAudio();
            return;
        }

        if (audio.ended) audio.currentTime = 0;
        audio.play().catch(error => {
            console.error("Playback failed:", error);
        });
    }

    function stopAudio() {
        const audio = audioObj.current;
        if (!audio) return;

        audio.pause();
        audio.currentTime = 0;
    }

    async function checkGuess() {
        stopAudio();
        try {
            const response = await fetch(`${API_BASE_URL}/api/clips/${clipToGuess.id}/guess`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: clipToGuess.id, guessedEngineType: currentlySelectedEngineType })
            })

            if (response.ok) {
                const data = await response.json();
                setResult(data);
                console.log("Successful post.");
                onEndGame(data);
            } else {
                console.error("Something went wrong. Redirecting to main page.");
                onLoadError?.();
                navigate("/", {
                    replace: true,
                    state: { error: "Could not load the requested item." }
                })
            }
        } catch (error) {
            console.error(error.message);
            onLoadError?.();
            navigate("/", {
                replace: true,
                state: { error: "Could not load the requested item." }
            })
        }
    }

    if (loading) {
        return (
            <>
                <Spinner size={96} />
            </>
        )
    }

    return (
        <>
            <div className='selected-engine-container'>
                {engineTypeIconPaths.map((path, id) => {
                    if (path.abbr === currentlySelectedEngineType) {
                        return <img
                            key={id}
                            src={path.path}
                            alt="Selected engine type icon"
                            className='selected-engine-type-icon-active'
                        />
                    } else if (path.abbr === "placeholder" && !currentlySelectedEngineType) {
                        return <img
                            key={id}
                            src={path.path}
                            alt="Choose an engine type!"
                            className='selected-engine-type-icon-active'
                        />
                    } else {
                        return <img
                            key={id}
                            src={path.path}
                            alt="Selected engine type icon"
                            className='selected-engine-type-icon'
                        />
                    }
                })}
            </div>
            <div className='play-sound-btn-container'>
                <button
                    type='button'
                    className='play-sound-btn'
                    onClick={playAudio}
                    aria-label='Engine sound'
                    aria-pressed={isPlaying}
                >
                    <img
                        src={isHoveredPlaySoundButton ? hoverPlaySoundButton : defaultPlaySoundButton}
                        alt=""
                        onMouseEnter={() => setIsHoveredPlaySoundButton(true)}
                        onMouseLeave={() => setIsHoveredPlaySoundButton(false)}
                    />
                </button>
            </div>
            <div className='volume-control'>
                <label htmlFor='engine-volume'>Volume</label>
                <input
                    id='engine-volume'
                    type='range'
                    min='0'
                    max='1'
                    step='0.05'
                    value={volume}
                    onChange={handleVolumeChange}
                    aria-label='Engine volume'
                />
                <output htmlFor='engine-volume'>{Math.round(volume * 100)}%</output>
            </div>
            <div className='engine-type-selection'>
                <EngineSelector currentlySelected={handleSelected} />
            </div>
            <div className='submit-button-container'>
                {isDisabledSubmitBtn ? (
                    <button type='button' className='btn--orange--rounded' onClick={checkGuess} disabled>Rev it!</button>
                ) : (
                    <button type='button' className='btn--orange--rounded' onClick={checkGuess}>Rev it!</button>
                )}
            </div>
        </>
    )
}

export default GameScreen