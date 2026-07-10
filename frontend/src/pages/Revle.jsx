import React, { useEffect, useState } from 'react'
import GameCard from '../components/GameCard'
import { revleRules } from '../utils/revle-rules'
import EngineSelector from '../components/EngineSelector';
import { useLocation } from 'react-router-dom';

function Revle() {

    const [isStartGame, setIsStartGame] = useState(false);
    const [isEndOfGame, setIsEndOfGame] = useState(false);
    const [isDisabledSubmitBtn, setIsDisabledSubmitBtn] = useState(true);
    const [selectedEngineType, setSelectedEngineType] = useState(null);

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
            {/* IF: start && end false display rules */}
            {!isStartGame && !isEndOfGame ? (
                <div className='game-card'>
                    <div className='gamemode-name'>{"Revle"}</div>
                    <pre className='gamemode-rules'>{revleRules}</pre>
                    <button type='button' className='play-game-btn' onClick={handleStartGame}><img src="src\assets\F1_tire_Pirelli_empty.svg.webp" alt="" /></button>
                </div>
                // ELSE-IF: start true but end false display game
            ) : isStartGame && !isEndOfGame ? (
                <div className='game-card'>
                    {/* <div className='gamemode-name'>{"Revle"}</div> */}
                    <div className='selected-engine-container'>
                        <img src="src\assets\I3-engine.svg" alt="" />
                    </div>
                    <button type='button' className='play-sound-btn'><img src="src\assets\play-sound-btn.svg" alt="" /></button>
                    <div className='engine-type-selection'>
                        <EngineSelector currentlySelected={handleSelected} />
                    </div>
                    {isDisabledSubmitBtn ? (
                        <button type='button' className='submit-choice' onClick={handleEndGame} disabled>Submit</button>
                    ) : (
                        <button type='button' className='submit-choice' onClick={handleEndGame}>Submit</button>
                    )}
                </div>
                // ELSE: (so start false but end true) display result
            ) : (
                <div className='game-card'>
                    <div className='gamemode-name'>{"Revle"}</div>
                    <pre className='gamemode-rules'>{revleRules}</pre>
                    <button type='button' ><img src="src\assets\F1_tire_Pirelli_empty.svg.webp" alt="" /></button>
                </div>
            )}
        </>
    )
}

export default Revle