import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import StartScreen from "../components/StartScreen";
import GameScreen from "../components/GameScreen";
import ResultScreen from "../components/ResultScreen";
import SummaryScreen from "../components/SummaryScreen";

function FiveRoundRevle({ gamemode, howManyRounds }) {

    const [isStartGame, setIsStartGame] = useState(false);
    const [isEndOfGame, setIsEndOfGame] = useState(false);
    const [roundCounter, setRoundCounter] = useState(1);
    const [roundResult, setRoundResult] = useState(null);
    const [resultsForSummary, setResultsForSummary] = useState([]);
    const [isSummaryRender, setIsSummaryRender] = useState(false);
    const [correctAnswers, setCorrectAnswers] = useState(0);

    const { key } = useLocation();

    useEffect(() => {
        setIsStartGame(false);
        setIsEndOfGame(false);
        setRoundCounter(0);
        setIsSummaryRender(false);
        setResultsForSummary([]);
        setCorrectAnswers(0);
    }, [key])

    function handleStartGame() {
        if (roundCounter <= howManyRounds) {
            setRoundCounter(roundCounter + 1);
            setIsStartGame(true);
            setIsEndOfGame(false);
        }
    }

    function handleEndGame(result) {
        setIsStartGame(false);
        setIsEndOfGame(true);
        setRoundResult(result);
        setResultsForSummary(current => [...current, result]);
    }

    function handleSummaryRender() {
        for (const result of resultsForSummary) {
            if (result.correct) {
                setCorrectAnswers(current => current + 1);
            }
        }
        setIsSummaryRender(true);

    }

    return (
        <div className="five-round-page">
            <div className="game-card">
                {!isStartGame && !isEndOfGame ? (
                    <StartScreen onStartGame={handleStartGame} titleOfTheGame={"Five rounds"} />
                ) : isStartGame && !isEndOfGame ? (
                    <GameScreen
                        onEndGame={handleEndGame}
                        gamemode={gamemode}
                    />
                ) : !isSummaryRender ? (
                    <>
                        <ResultScreen correctEngine={roundResult} />
                        <div className="continue-btn-container">
                            {roundCounter < howManyRounds ? (
                                <button className="btn--orange--rounded" onClick={handleStartGame}>Continue to the next round</button>
                            ) : (
                                <button className="btn--orange--rounded" onClick={handleSummaryRender}>Continue to summary</button>
                            )}
                        </div>
                    </>
                ) : (
                    <SummaryScreen
                        numberOfCorrect={correctAnswers}
                        howManyRounds={howManyRounds}
                        gamemode={gamemode}
                    />
                )}
            </div>
        </div>
    )
}

export default FiveRoundRevle