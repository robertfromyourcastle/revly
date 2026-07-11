import React, { useEffect, useState } from 'react'
import GameCard from '../components/GameCard'
import EngineSelector from '../components/EngineSelector';
import { useLocation } from 'react-router-dom';

import '../pages/revle.css';
import { engineTypeIconPaths } from '../utils/engineTypeIconPath';

function Revle() {

    const [isStartGame, setIsStartGame] = useState(false);
    const [isEndOfGame, setIsEndOfGame] = useState(false);
    const [isDisabledSubmitBtn, setIsDisabledSubmitBtn] = useState(true);
    const [selectedEngineType, setSelectedEngineType] = useState(null);

    const [isHoveredPlaySoundButton, setIsHoveredPlaySoundButton] = useState(false);
    const defaultPlaySoundButton = "src\\assets\\play-sound-1.svg";
    const hoverPlaySoundButton = "src\\assets\\play-sound-2.svg";

    const { key } = useLocation();

    useEffect(() => {
        setIsStartGame(false);
        setIsEndOfGame(false);
        setSelectedEngineType(null);
    }, [key])

    useEffect(() => {
        if (selectedEngineType) {
            setIsDisabledSubmitBtn(false);
        }
    }, [selectedEngineType])


    function handleStartGame() {
        setIsStartGame(true);
    }

    function handleEndGame() {
        setIsStartGame(false);
        setIsEndOfGame(true);

    }

    function handleSelected(selectedType) {
        setIsDisabledSubmitBtn(true);
        setSelectedEngineType(selectedType);
    }

    return (
        <>
            <div className='game-card'>
                {/* IF: start && end false display rules */}
                {!isStartGame && !isEndOfGame ? (
                    <>
                        <div className='gamemode-name-container'>
                            <span className='gamemode-name'>
                                Revle
                            </span>
                        </div>
                        <div className='gamemode-rules'>
                            <span className='first-line-of-rules'>
                                So you think you know cars?
                            </span>
                            <p className='rest-of-rules'>
                                The rules are simple,
                                you'll hear an engine sound
                                then you'll try to guess how many pistons it's got.
                            </p>
                        </div>
                        <button type='button' className='play-game-btn' onClick={handleStartGame}><img src="src\assets\F1_tire_Pirelli_empty.svg.webp" alt="" /></button>
                    </>
                    // ELSE-IF: start true but end false display game
                ) : isStartGame && !isEndOfGame ? (
                    <>
                        <div className='selected-engine-container'>
                            {engineTypeIconPaths.map((path, id) => {
                                if (path.abbr === selectedEngineType) {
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
                                />
                            </button>
                        </div>
                        <div className='engine-type-selection'>
                            <EngineSelector currentlySelected={handleSelected} />
                        </div>
                        <div className='submit-button-container'>
                            {isDisabledSubmitBtn ? (
                                <button type='button' className='submit-choice' onClick={handleEndGame} disabled>Rev it!</button>
                            ) : (
                                <button type='button' className='submit-choice' onClick={handleEndGame}>Rev it!</button>
                            )}
                        </div>
                    </>
                    // ELSE: (so start false but end true) display result
                ) : (
                    <>
                        <div className='result-container'>
                            <span className='game-result'>Result</span>
                        </div>
                        <div className='answer-reveal-container'>
                            <span className='answer-reveal-sentence'>it's a(n)</span>
                            <img
                                src='src\assets\v10-red.svg'
                                alt=''
                            />
                            <button type='button' className='button-like-answer' disabled>I4</button>
                        </div>
                        {/* <input type="text" name='name' className='name' placeholder='Your name'/> */}
                    </>
                )}
            </div >
        </>
    )
}

export default Revle