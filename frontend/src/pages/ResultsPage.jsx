import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ResultsPage() {
  const { pollId } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch(`/api/results/${pollId}`);
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || json.message || "Gagal memuat hasil vote");
        if (!mounted) return;
        setData(json);
      } catch (err) {
        if (!mounted) return;
        setError(err.message || "Terjadi kesalahan");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => (mounted = false);
  }, [pollId]);

  if (loading) return <div className="loading-state">Memuat hasil...</div>;
  if (error) return (
    <div className="results-container">
      <p className="error">Error: {error}</p>
    </div>
  );
  if (!data) return (
    <div className="results-container">
      <p className="muted">Tidak ada data.</p>
    </div>
  );

  const poll = data.poll;
  const results = data.results || [];
  const totalVotes = data.totalVotes || 0;

  return (
    <div className="results-container">
      <header className="results-header">
        <h1>{poll.title || "Hasil Vote"}</h1>
        <span className="total-badge">🗳️ {totalVotes} suara</span>
      </header>

      <ul className="results-list">
        {results.map((opt) => {
          const percent = totalVotes > 0 ? Math.round((opt.voteCount / totalVotes) * 100) : 0;
          return (
            <li key={opt.optionId} className="result-item">
              <div className="result-meta">
                <div className="label">{opt.label}</div>
                <div className="count">{opt.voteCount} • {percent}%</div>
              </div>
              <div className="bar" aria-hidden>
                <div className="bar-fill" style={{ width: `${percent}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
