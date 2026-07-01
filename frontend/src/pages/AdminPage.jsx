import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ADMIN_KEY = "MISSUA123";

export default function AdminPage() {
	const [polls, setPolls] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [title, setTitle] = useState("");
	const [options, setOptions] = useState("");

	async function fetchPolls() {
		setLoading(true);
		try {
			const res = await fetch("/api/admin/polls", {
				headers: { "x-admin-key": ADMIN_KEY },
			});
			const json = await res.json();
			if (!res.ok) throw new Error(json.error || json.message || "Gagal memuat polls");
			setPolls(json || []);
		} catch (e) {
			setError(e.message);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchPolls();
	}, []);

	async function handleCreate(e) {
		e.preventDefault();
		const opts = options.split(",").map((s) => s.trim()).filter(Boolean);
		try {
			const res = await fetch("/api/admin/polls", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"x-admin-key": ADMIN_KEY,
				},
				body: JSON.stringify({ title, options: opts }),
			});
			const json = await res.json();
			if (!res.ok) throw new Error(json.error || json.message || "Gagal membuat poll");
			setTitle("");
			setOptions("");
			fetchPolls();
		} catch (e) {
			setError(e.message);
		}
	}

	async function handleDelete(id) {
		if (!confirm("Hapus poll ini?")) return;
		try {
			const res = await fetch(`/api/admin/polls/${id}`, {
				method: "DELETE",
				headers: { "x-admin-key": ADMIN_KEY },
			});
			const json = await res.json();
			if (!res.ok) throw new Error(json.error || json.message || "Gagal menghapus");
			fetchPolls();
		} catch (e) {
			setError(e.message);
		}
	}

	return (
		<div className="admin-container">
			<h1>Admin — Polls</h1>
			{error && <p className="error">Error: {error}</p>}

			<section className="create-poll">
				<h2>Buat Poll Baru</h2>
				<form onSubmit={handleCreate}>
					<div className="field">
						<label>Judul</label>
						<input value={title} onChange={(e) => setTitle(e.target.value)} required />
					</div>
					<div className="field">
						<label>Opsi (pisahkan dengan koma)</label>
						<input value={options} onChange={(e) => setOptions(e.target.value)} placeholder="Ya, Tidak, Mungkin" required />
					</div>
					<div className="form-actions">
						<button className="btn-primary" type="submit">Buat</button>
					</div>
				</form>
			</section>

			<section className="poll-list-wrap">
				<h2>Daftar Poll</h2>
				{loading ? <p>Memuat...</p> : null}
				<ul className="poll-list">
					{polls.map((p) => (
						<li key={p.id} className="poll-item">
							<div className="poll-main">
								<div className="poll-title">{p.title}</div>
								<div className="poll-meta">{(p.options || []).length} opsi</div>
							</div>
							<div className="admin-actions">
								<Link className="btn-secondary" to={`/results/${p.id}`}>Lihat Hasil</Link>
								{p.token ? <Link className="btn-secondary" to={`/vote/${p.token}`}>Link Vote</Link> : <span className="muted">No token</span>}
								<button className="btn-danger" onClick={() => handleDelete(p.id)}>Hapus</button>
							</div>
						</li>
					))}
				</ul>
			</section>
		</div>
	);
}
