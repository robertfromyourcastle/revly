import React, { useState } from 'react'
import GameCard from '../components/GameCard'
import { revleRules } from '../utils/revle-rules'

function Revle() {

    const [isStartGame, setIsStartGame] = useState(false);
    const [isEndOfGame, setIsEndOfGame] = useState(false);

    return (
        <>
            {!isStartGame && !isEndOfGame ? (
                <div className='game-card'>
                    <div className='gamemode-name'>{"Revle"}</div>
                    <pre className='gamemode-rules'>{revleRules}</pre>
                    <button type='button'><img src="src\assets\F1_tire_Pirelli_empty.svg.webp" alt="" /></button>
                </div>
            ) : isStartGame && !isEndOfGame ? (
                <div className='game-card'>
                    <div className='gamemode-name'>{"Revle"}</div>
                    <pre className='gamemode-rules'>{revleRules}</pre>
                    <button type='button' ><img src="src\assets\F1_tire_Pirelli_empty.svg.webp" alt="" /></button>
                </div>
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