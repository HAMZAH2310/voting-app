import express from "express";
import db from "../db/database.js";

const router = express.Router();

router.get("/:pollId", (req, res) => {
  const { pollId } = req.params;
  const poll = db.prepare("SELECT * FROM polls WHERE id = ?").get(pollId);
  if (!poll) return res.status(404).json({ error: "Poll tidak ditemukan" });

  const results = db.prepare(`
    SELECT o.id as optionId, o.label, COUNT(v.id) as voteCount
    FROM options o
    LEFT JOIN votes v ON v.option_id = o.id
    WHERE o.poll_id = ?
    GROUP BY o.id
    ORDER BY voteCount DESC
  `).all(pollId);

  const totalVotes = results.reduce((sum, r) => sum + r.voteCount, 0);
  res.json({ poll, results, totalVotes });
});

export default router;