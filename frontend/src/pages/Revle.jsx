import { useState } from 'react'

import '../pages/revle.css';

import StartScreen from '../components/StartScreen';
import GameScreen from '../components/GameScreen';
import ResultScreen from '../components/ResultScreen';
import { getLocalDateISO, getStoredJSON, getStoredValue, setStoredValue } from '../utils/localDate';

function Revle() {

    const todaysDate = getLocalDateISO();

    const lastPlayedDate = getStoredValue("lastPlayedDate");
    const lastResult = getStoredJSON("lastResult");

    const [isStartGame, setIsStartGame] = useState(false);
    const [isEndOfGame, setIsEndOfGame] = useState(lastPlayedDate === todaysDate);
    const [result, setResult] = useState(lastResult);

    function handleStartGame() {
        setIsStartGame(true);
    }

    function handleEndGame(result) {
        setIsStartGame(false);
        setIsEndOfGame(true);
        setResult(result);
        setStoredValue("lastPlayedDate", todaysDate);
        setStoredValue("lastResult", JSON.stringify(result));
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