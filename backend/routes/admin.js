import express from "express";
import { nanoid } from "nanoid";
import db from "../db/database.js";
import { requireAdmin } from "../middleware/adminAuth.js";

const router = express.Router();
router.use(requireAdmin);

router.get("/polls", (req, res) => {
  const polls = db.prepare("SELECT * FROM polls ORDER BY created_at DESC").all();
  const getOptions = db.prepare("SELECT id, label FROM options WHERE poll_id = ?");
  const getToken = db.prepare("SELECT id FROM tokens WHERE poll_id = ? AND is_used = 0 LIMIT 1");

  const result = polls.map((p) => {
    const options = getOptions.all(p.id);
    const tokenRow = getToken.get(p.id);
    return { ...p, options, token: tokenRow?.id || null };
  });

  res.json(result);
});

router.post("/polls", (req, res) => {
  const { title, description, options } = req.body;
  if (!title || !Array.isArray(options) || options.length < 2) {
    return res.status(400).json({ error: "Judul dan minimal 2 opsi diperlukan" });
  }

  const pollId = nanoid(10);
  db.prepare("INSERT INTO polls (id, title, description) VALUES (?, ?, ?)")
    .run(pollId, title, description || "");

  const insertOption = db.prepare("INSERT INTO options (id, poll_id, label) VALUES (?, ?, ?)");
  for (const label of options) insertOption.run(nanoid(8), pollId, label);

  const defaultToken = nanoid(10);
  db.prepare("INSERT INTO tokens (id, poll_id, voter_label) VALUES (?, ?, ?)")
    .run(defaultToken, pollId, "Default Voter");

  res.status(201).json({ pollId, title, token: defaultToken });
});

router.post("/polls/:pollId/tokens", (req, res) => {
  const { pollId } = req.params;
  const { count, labels } = req.body;

  const poll = db.prepare("SELECT id FROM polls WHERE id = ?").get(pollId);
  if (!poll) return res.status(404).json({ error: "Poll tidak ditemukan" });

  const names = labels?.length ? labels : Array(count || 0).fill(null);
  const insertToken = db.prepare("INSERT INTO tokens (id, poll_id, voter_label) VALUES (?, ?, ?)");

  const tokens = names.map((label) => {
    const token = nanoid(10);
    insertToken.run(token, pollId, label);
    return { token, voter_label: label };
  });

  res.status(201).json({ tokens });
});

export default router;
