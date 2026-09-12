import { useState, useEffect } from "react";
import { engineTypeIconPaths } from "../utils/engineTypeIconPath";
import { loseMessages } from "../utils/loseMessages";
import { winMessages } from "../utils/winMessages"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function ResultScreen({ correctEngine }) {

    const [result, setResult] = useState(correctEngine.correct);
    const [resultEngineType, setResultEngineType] = useState(correctEngine.actualEngineType);
    const [resultMsg, setResultMsg] = useState(null);

    useEffect(() => {
        if (result) {
            const rngNum = Math.floor(Math.random() * winMessages.length);
            setResultMsg(winMessages[rngNum]);
        } else {
            const rngNum = Math.floor(Math.random() * loseMessages.length);
            setResultMsg(loseMessages[rngNum]);
        }
    }, [result])

    return (
        <>
            <div className='result-container'>
                {/* PISTON CUP or SOMETHING CUP IMAGE */}
                <span className='game-result'>{resultMsg}</span>
                {/* checkered flag line */}
            </div>
            <div className='answer-reveal-container'>
                <span className='answer-reveal-sentence'>
                    it's a(n)
                </span>
                {engineTypeIconPaths.map(path => {
                    if (path.abbr === resultEngineType) {
                        return <img
                            key={path}
                            src={path.path}
                            alt="Result engine type"
                        />
                    }
                })}
                <button type='button' className='button-like-answer' disabled>{resultEngineType}</button>
            </div>
            {/* <input type="text" name='name' className='name' placeholder='Your name'/> */}
        </>
    )
}

export default ResultScreen