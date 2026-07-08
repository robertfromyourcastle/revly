import React, { useState } from 'react'

function GameCard({ gameName, rules }) {
    const [gameModeName, setGameModeName] = useState(gameName);
    const [gameModeRules, setGameModeRules] = useState(rules);

    return (
        <div className='game-card'>
            <div className='gamemode-name'>{gameName}</div>
            <pre className='gamemode-rules'>{gameModeRules}</pre>

        </div>
    )
}

export default GameCard