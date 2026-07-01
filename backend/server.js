import express from "express";
import cors from "cors";
import adminRoutes from "./routes/admin.js";
import voteRoutes from "./routes/vote.js";
import resultsRoutes from "./routes/results.js"

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/admin", adminRoutes)
app.use("/api/vote", voteRoutes)
app.use("/api/results", resultsRoutes)

app.listen(4000, () => {
    console.log("Server berjalan di http://localhost:4000");
});