import { useEffect, useState } from "react";

function EngineSelector({ currentlySelected }) {

    const types = ['I3', 'I4', 'I5', 'I6', 'V6', 'V8', 'V10'];

    const [selected, setSelected] = useState(null);

    useEffect(() => {
        currentlySelected(selected)
    }, [selected]);

    return (
        <>
            {types.map((type) => {
                const isActive = selected === type;

                return (
                    <button
                        key={type}
                        type="button"
                        onClick={() => setSelected(type)}
                        className={`engine-type ${isActive ? "active" : ""}`}
                    >
                        {type}
                    </button>
                )
            })}
        </>
    )
}

export default EngineSelector