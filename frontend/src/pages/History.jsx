
import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function History() {
  const [analyses, setAnalyses] = useState([]);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      const response = await API.get("/analyses");
      setAnalyses(response.data);
    } catch (err) {
      setError("Unable to load analysis history");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const deleteAnalysis = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this analysis?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/analyses/${id}`);

      setAnalyses((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (err) {
      setError("Unable to delete analysis");
    }
  };

  return (
    <div className="page">

      <h1>Previous Analyses</h1>

      {error && <p className="error">{error}</p>}

      {analyses.length === 0 && (
        <p>No previous analyses found.</p>
      )}

      {analyses.map((item) => (
        <div className="history-card" key={item._id}>

          <h3>{item.resumeName}</h3>

          <h2>{item.matchScore}% Match</h2>

          <p>{item.summary}</p>

          <small>
            {new Date(item.createdAt).toLocaleString()}
          </small>

          <div className="history-actions">
            <Link to={`/analysis/${item._id}`}>
              View Details
            </Link>

            <button
              onClick={() => deleteAnalysis(item._id)}
              className="delete-button"
            >
              Delete
            </button>
          </div>

        </div>
      ))}

    </div>
  );
}

export default History;
