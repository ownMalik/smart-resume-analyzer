
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import History from "./pages/History";

import API from "./services/api";
import { useEffect, useState } from "react";

function AnalysisDetails({ id }) {
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get(`/analyses/${id}`)
      .then((response) => setAnalysis(response.data))
      .catch(() => setError("Analysis not found"));
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!analysis) return <p>Loading...</p>;

  return (
    <div className="page">
      <h1>Analysis Details</h1>
      <p>Resume: {analysis.resumeName}</p>
      <h2>Match Score: {analysis.matchScore}%</h2>
      <p>{analysis.summary}</p>

      <h3>Matching Skills</h3>
      <ul>
        {analysis.matchedSkills.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>

      <h3>Missing Keywords</h3>
      <ul>
        {analysis.missingKeywords.map((word, i) => (
          <li key={i}>{word}</li>
        ))}
      </ul>

      <h3>Improvements</h3>
      <ul>
        {analysis.improvements.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/history" element={<History />} />

        <Route
          path="/analysis/:id"
          element={<DetailsWrapper />}
        />
      </Routes>
    </BrowserRouter>
  );
}

import { useParams } from "react-router-dom";

function DetailsWrapper() {
  const { id } = useParams();
  return <AnalysisDetails id={id} />;
}

export default App;
