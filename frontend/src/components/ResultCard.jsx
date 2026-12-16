
function ResultCard({ analysis }) {
  return (
    <div className="result-container">

      <h2>Analysis Results</h2>

      <div className="score-card">
        <p>Resume Match Score</p>

        <h1>{analysis.matchScore}%</h1>

        <p>{analysis.resumeName}</p>
      </div>

      <div className="result-section">
        <h3>Overall Summary</h3>
        <p>{analysis.summary}</p>
      </div>

      <div className="result-section">
        <h3>Matching Skills</h3>

        {analysis.matchedSkills.map((skill, index) => (
          <span className="skill" key={index}>
            {skill}
          </span>
        ))}
      </div>

      <div className="result-section">
        <h3>Missing Keywords</h3>

        {analysis.missingKeywords.map((keyword, index) => (
          <span className="missing" key={index}>
            {keyword}
          </span>
        ))}
      </div>

      <div className="result-section">
        <h3>Improvement Suggestions</h3>

        <ul>
          {analysis.improvements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

    </div>
  );
}

export default ResultCard;
