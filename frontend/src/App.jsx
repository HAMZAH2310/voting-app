import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import VotePage from "./pages/VotePage.jsx";
import ResultsPage from "./pages/ResultsPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin" replace />} />
        <Route path="/vote/:token" element={<VotePage />} />
        <Route path="/results/:pollId" element={<ResultsPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
