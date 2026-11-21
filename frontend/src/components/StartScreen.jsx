import startButton from '../assets/F1_tire_Pirelli_empty.svg.webp'

function StartScreen({ onStartGame, titleOfTheGame }) {
    return (
        <>
            <div className='gamemode-name-container'>
                <span className='gamemode-name'>
                    {titleOfTheGame}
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
                {/* TODO: dynamic update on gamemode */}
                <p className="rest-of-rules">
                    Same for everyone, each day a new one.
                </p>
                <p className="rest-of-rules">
                    You only get one shot. Nothing to worry.
                </p>
            </div>
            <button type='button' className='play-game-btn' onClick={onStartGame}><img src={startButton} alt="" /></button>
        </>
    )
}

export default StartScreen