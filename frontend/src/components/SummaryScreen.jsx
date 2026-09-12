import { useEffect, useState } from "react";

import { roundMessages } from "../utils/roundMessages";
import LeaderboardDisplay from "./LeaderboardDisplay";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const urlSplitAtSlashesArr = window.location.href.split("/");
const gamemode = urlSplitAtSlashesArr[urlSplitAtSlashesArr.length - 1];

function SummaryScreen({ numberOfCorrect, howManyRounds }) {

    const [resultMsg, setResultMsg] = useState(null);
    const [nameInput, setNameInput] = useState("");
    const [isLeaderboardNeededToShow, setIsLeaderboardNeededToShow] = useState(false);
    const [submittedUser, setSubmittedUser] = useState(null);



    useEffect(() => {
        const rngNum = Math.floor(Math.random() * roundMessages.length);
        setResultMsg(roundMessages[rngNum]);
    }, [])

    function handleShowLeaderboard() {
        setIsLeaderboardNeededToShow(true);
    }

    async function handlePostToLeaderboard(e) {
        e.preventDefault();
        console.log({ playerName: nameInput, score: numberOfCorrect, gameMode: gamemode.toUpperCase().replace("-", "_") })
        try {
            const response = await fetch(`${API_BASE_URL}/api/leaderboard`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ playerName: nameInput, score: numberOfCorrect, gameMode: gamemode.toUpperCase().replace("-", "_") })
            })

            if (response.ok) {
                const data = await response.json();
                console.log("Successful post.");
                console.log(data)
                setSubmittedUser(data)
                setIsLeaderboardNeededToShow(true);
            } else {
                console.log("Something went wrong. Status code: ", response.status);
            }
        } catch (error) {
            console.error(error.message);
        }
    }

    return (
        <>
            {!isLeaderboardNeededToShow ? (
                <>
                    <div className="result-container">
                        <div className="game-result">{resultMsg}</div>
                    </div>
                    <div className="summary-result-reveal-container">
                        <div className="summary-result">{howManyRounds}/{numberOfCorrect}</div>
                    </div>
                    <form onSubmit={handlePostToLeaderboard} className="leaderboard-form">
                        <input type="text" className="input-field" onChange={(e) => setNameInput(e.target.value)} placeholder="Your name here" value={nameInput} />
                        <button type="submit" className="btn--orange--rounded">Post your score</button>
                        <button type="button" className="btn--orange--rounded" onClick={handleShowLeaderboard}>Leaderboard</button>
                    </form>
                </>
            ) : (
                <LeaderboardDisplay
                    gamemode={gamemode}
                    currentUserName={submittedUser ? submittedUser.playerName : null}
                    currentUserId={submittedUser ? submittedUser.id : null}
                    onBack={() => setIsLeaderboardNeededToShow(false)}
                    howManyRounds={howManyRounds}
                />
            )}
        </>
    )
}

export default SummaryScreen