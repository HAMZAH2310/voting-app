import express from "express";
import { nanoid } from "nanoid";
import db from "../db/database.js";

const router = express.Router();

router.get("/token/:token", (req, res) => {
  const { token } = req.params;
  const tokenRow = db.prepare("SELECT * FROM tokens WHERE id = ?").get(token);
  if (!tokenRow) return res.status(404).json({ error: "Token tidak valid" });
  if (tokenRow.is_used) return res.status(409).json({ error: "Token sudah digunakan" });

  const poll = db.prepare("SELECT * FROM polls WHERE id = ?").get(tokenRow.poll_id);
  if (poll.is_closed) return res.status(403).json({ error: "Poll sudah ditutup" });

  const options = db.prepare("SELECT id, label FROM options WHERE poll_id = ?").all(poll.id);
  res.json({ poll: { id: poll.id, title: poll.title, description: poll.description }, options });
});

router.post("/token/:token/submit", (req, res) => {
  const { token } = req.params;
  const { optionId } = req.body;
  if (!optionId) return res.status(400).json({ error: "optionId diperlukan" });

  const submitTx = db.transaction(() => {
    const tokenRow = db.prepare("SELECT * FROM tokens WHERE id = ?").get(token);
    if (!tokenRow) throw { status: 404, message: "Token tidak valid" };
    if (tokenRow.is_used) throw { status: 409, message: "Token sudah digunakan" };

    const poll = db.prepare("SELECT * FROM polls WHERE id = ?").get(tokenRow.poll_id);
    if (poll.is_closed) throw { status: 403, message: "Poll tidak aktif" };

    const option = db.prepare("SELECT * FROM options WHERE id = ? AND poll_id = ?").get(optionId, poll.id);
    if (!option) throw { status: 400, message: "Opsi tidak valid" };

    db.prepare("INSERT INTO votes (id, poll_id, option_id) VALUES (?, ?, ?)").run(nanoid(12), poll.id, optionId);
    db.prepare("UPDATE tokens SET is_used = 1, used_at = datetime('now') WHERE id = ?").run(token);
  });

  try {
    submitTx();
    res.json({ message: "Vote berhasil disimpan" });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || "Terjadi kesalahan" });
  }
});

export default router;