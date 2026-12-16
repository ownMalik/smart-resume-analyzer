
import { useState } from "react";
import API from "../services/api";
import ResultCard from "../components/ResultCard";

function Home() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async (e) => {
    e.preventDefault();

    setError("");
    setAnalysis(null);

    if (!resume) {
      setError("Please select a PDF resume");
      return;
    }

    if (resume.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }

    if (resume.size > 5 * 1024 * 1024) {
      setError("Maximum PDF size is 5MB");
      return;
    }

    if (jobDescription.trim().length < 50) {
      setError("Enter a job description of at least 50 characters");
      return;
    }

    const formData = new FormData();

    formData.append("resume", resume);
    formData.append("jobDescription", jobDescription);

    try {
      setLoading(true);

      const response = await API.post(
        "/analyses/analyze",
        formData
      );

      setAnalysis(response.data.analysis);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Check your backend."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">

      <div className="hero">
        <h1>Smart Resume Analyzer</h1>

        <p>
          Discover how well your resume matches
          your dream job using AI.
        </p>
      </div>

      <form className="upload-form" onSubmit={handleAnalyze}>

        <label>Upload Your Resume (PDF)</label>

        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) => {
            setResume(e.target.files[0] || null);
            setAnalysis(null);
            setError("");
          }}
        />

        <label>Paste Job Description</label>

        <textarea
          rows="9"
          placeholder="Paste the complete job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />

        {error && (
          <p className="error">{error}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Analyzing Resume..." : "Analyze My Resume"}
        </button>

      </form>

      {analysis && (
        <ResultCard analysis={analysis} />
      )}

    </div>
  );
}

export default Home;
