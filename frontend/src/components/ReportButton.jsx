import { useState } from "react"

import reportButton from '../assets/report-btn.svg'

import './reportButton.css'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function ReportButton() {
    const [message, setMessage] = useState("");
    const [isModalShown, setIsModalShown] = useState(false);

    const handleReportSubmission = async () => {
        await postReportMessage(message);
        setIsModalShown(false);
    }

    async function postReportMessage(message) {
        try {
            const response = await fetch(`${API_BASE_URL}/api/report`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message })
            })

            if (response.ok) {
                console.log("Successful post.")
                setMessage("");
            } else {
                console.error("Something went wrong with the error status code: ", response.status)
            }
        } catch (error) {
            console.error(error.message);
        }
    }

    return (
        <>
            <button type="button" className="report-btn" onClick={() => setIsModalShown(true)}><img src={reportButton} /></button>

            {isModalShown && (
                <div className="modal">
                    <div className="modal-content">
                        <button className="close-btn" onClick={() => setIsModalShown(false)}>&times;</button>
                        <label className="label">
                            Describe the bug or typo you encountered:

                            <textarea name="report-field" className="textarea-field" onChange={(e) => setMessage(e.target.value)} value={message} />
                        </label>
                        {/* <input type="text" className="input-field" onChange={(e) => setMessage(e.target.value)} value={message} /> */}
                        {message && message.trim() !== "" ? (
                            <button type="button" className="btn--orange--rounded" onClick={handleReportSubmission}>Report it!</button>
                        ) : (
                            <button type="button" className="btn--orange--rounded" onClick={handleReportSubmission} disabled>Report it!</button>
                        )}
                    </div>
                </div>
            )}
        </>
    )
}

export default ReportButton