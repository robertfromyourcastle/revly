import { useState, useEffect, useRef } from 'react';

import { engineTypeIconPaths } from '../utils/engineTypeIconPath';
import EngineSelector from './EngineSelector';
import { useNavigate } from 'react-router-dom';

import hoverPlaySoundButton from '../assets/play-sound-2.svg'
import defaultPlaySoundButton from '../assets/play-sound-1.svg'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function GameScreen({ onEndGame, onLoadError, gamemode }) {

    const hasfetched = useRef(false);
    const navigate = useNavigate();

    const [currentlySelectedEngineType, setCurrentlySelectedEngineType] = useState(null);
    const [isDisabledSubmitBtn, setIsDisabledSubmitBtn] = useState(true);
    const [result, setResult] = useState(null);

    const [isHoveredPlaySoundButton, setIsHoveredPlaySoundButton] = useState(false);

    const [clipToGuess, setClipToGuess] = useState(null);
    const audioObj = useRef(null);



    useEffect(() => {
        if (hasfetched.current) return;
        hasfetched.current = true;

        async function fetchClipToGuess() {
            try {
                const response = await fetch(`${API_BASE_URL}/api/clips/${gamemode}`)
                if (response.ok) {
                    const data = await response.json();
                    setClipToGuess(data);
                    console.log("Successful fetch.");
                    console.log(data);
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
        fetchClipToGuess();
    }, [])


    useEffect(() => {
        if (currentlySelectedEngineType) {
            setIsDisabledSubmitBtn(false);
        }
    }, [currentlySelectedEngineType])

    useEffect(() => {
        if (clipToGuess) {
            audioObj.current = new Audio(clipToGuess.fileUrl);
        }
    }, [clipToGuess])

    function handleSelected(selectedType) {
        setIsDisabledSubmitBtn(true);
        setCurrentlySelectedEngineType(selectedType);
    }

    function playAudio() {
        if (clipToGuess) {
            /* // 1. Initialize the Audio Context
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();

            // 2. Create a source node from your existing Audio element
            const source = audioContext.createMediaElementSource(audioObj.current);

            // 3. Create a Gain Node (Volume controller - can go above 1.0!)
            const gainNode = audioContext.createGain();
            gainNode.gain.setValueAtTime(0.5, audioContext.currentTime); // Set target volume limit

            // 4. Create a Dynamics Compressor Node (The Limiter)
            const limiter = audioContext.createDynamicsCompressor();
            limiter.threshold.setValueAtTime(-3, audioContext.currentTime); // Start compressing at -3dB
            limiter.knee.setValueAtTime(0, audioContext.currentTime);       // Hard limit
            limiter.ratio.setValueAtTime(20, audioContext.currentTime);     // High compression ratio (brick-wall)

            // 5. Connect the audio chain: Source -> Volume -> Limiter -> Speakers
            source.connect(gainNode);
            gainNode.connect(limiter);
            limiter.connect(audioContext.destination); */

            audioObj.current.play().catch(error => {
                console.error("Playback failed:", error);
            });
        }
    }

    async function checkGuess() {
        audioObj.current.pause()
        audioObj.current.currentTime = 0;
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
                    }
                    return <img
                        key={id}
                        src={path.path}
                        alt="Selected engine type icon"
                        className='selected-engine-type-icon'
                    />
                })}
            </div>
            <div className='play-sound-btn-container'>
                <button type='button' className='play-sound-btn'>
                    <img
                        src={isHoveredPlaySoundButton ? hoverPlaySoundButton : defaultPlaySoundButton}
                        alt="Play engine sound button"
                        onMouseEnter={() => setIsHoveredPlaySoundButton(true)}
                        onMouseLeave={() => setIsHoveredPlaySoundButton(false)}
                        onClick={playAudio}
                    />
                </button>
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