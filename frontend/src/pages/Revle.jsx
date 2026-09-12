import React, { useEffect, useState } from 'react'
import GameCard from '../components/GameCard'
import EngineSelector from '../components/EngineSelector';
import { useLocation } from 'react-router-dom';

import '../pages/revle.css';

import StartScreen from '../components/StartScreen';
import GameScreen from '../components/GameScreen';
import ResultScreen from '../components/ResultScreen';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function Revle() {

    const todaysDate = Temporal.Now.plainDateISO().toString();

    const lastPlayedDate = localStorage.getItem("lastPlayedDate") || "";
    const lastResult = JSON.parse(localStorage.getItem("lastResult")) || "";

    const [lastPlayedDateState, setLastPlayedDateState] = useState(lastPlayedDate);
    const [isStartGame, setIsStartGame] = useState(false);
    const [isEndOfGame, setIsEndOfGame] = useState(false);
    const [result, setResult] = useState(lastResult);

    const { key } = useLocation();

    useEffect(() => {

        if (lastPlayedDateState === todaysDate) {
            setIsStartGame(false);
            setIsEndOfGame(true);
        } else {
            setIsStartGame(false);
            setIsEndOfGame(false);
        }
    }, [key, lastPlayedDate])

    function handleStartGame() {
        if (lastPlayedDate !== true) {
            setIsStartGame(true);
        }
    }

    function handleEndGame(result) {
        setIsStartGame(false);
        setIsEndOfGame(true);
        setResult(result);
        localStorage.setItem("lastPlayedDate", todaysDate);
        setLastPlayedDateState(localStorage.getItem("lastPlayedDate"));
        localStorage.setItem("lastResult", JSON.stringify(result));
    }

    return (
        <div className='revle-page'>
            <div className='game-card'>
                {!isStartGame && !isEndOfGame ? (
                    <StartScreen onStartGame={handleStartGame} titleOfTheGame={"Revle"} />
                ) : isStartGame && !isEndOfGame ? (
                    <GameScreen
                        onEndGame={handleEndGame}
                    />
                ) : (
                    <ResultScreen correctEngine={result} />
                )}
            </div>
        </div>
    )
}

export default Revle