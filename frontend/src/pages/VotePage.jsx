import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function VotePage() {
    const { token } = useParams();
    const [data, setData] = useState(null);
    const [selected, setSelected] = useState(null);
    const [error, setError] = useState(null);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        fetch(`/api/vote/token/${token}`)
            .then(async (res) => {
                const json = await res.json();
                if(!res.ok) throw new Error(json.error || json.message);
                setData(json);
            })
            .catch((err) => setError(err.message));
    }, [token]);

    const handleSubmit = async () => {
        const res = await fetch(`/api/vote/token/${token}/submit`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({optionId: selected}),
        });
        const json = await res.json();
        if(res.ok) setSubmitted(true);
        else setError(json.error || json.message);
    };

    if(error) return (
        <div className="vote-container">
            <p className="error">Error: {error}</p>
        </div>
    );

    if (!data) return (
        <div className="loading-state">Memuat...</div>
    );

    if (submitted) return (
        <div className="vote-success">
            <div className="success-icon">✓</div>
            <h2>Terima kasih!</h2>
            <p>Suara kamu telah tercatat.</p>
        </div>
    );

    return (
        <div className="vote-container">
            <h1>{data.poll.title}</h1>
            <div className="vote-options">
                {data.options.map((opt) => (
                    <button
                        key={opt.id}
                        className={`vote-option-btn${selected === opt.id ? " selected" : ""}`}
                        onClick={() => setSelected(opt.id)}
                    >
                        <span className="radio-indicator" />
                        <span className="option-label">{opt.label}</span>
                    </button>
                ))}
            </div>

            <button
                className="btn-primary vote-submit"
                disabled={!selected}
                onClick={handleSubmit}
            >
                <span>Kirim Vote</span>
            </button>
        </div>
    );
}