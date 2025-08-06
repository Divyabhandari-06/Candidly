import React, { useState } from "react";

export default function Analyzer() {
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = () => {
    if (!resumeText.trim()) return;

    const keywords = ["JavaScript", "React", "Node", "Bootstrap", "API"];
    const found = keywords.filter((word) =>
      resumeText.toLowerCase().includes(word.toLowerCase())
    );
    const missing = keywords.filter((kw) => !found.includes(kw));

    setAnalysis({ keywordsFound: found, missing });
  };

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">AI Resume Analyzer</h2>

      <div className="card shadow-sm p-4 mb-4">
        <h5 className="mb-3 text-primary">Paste Your Resume Text</h5>
        <textarea
          rows="7"
          className="form-control mb-3"
          placeholder="Paste here..."
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
        ></textarea>
        <div className="text-end">
          <button onClick={handleAnalyze} className="btn btn-outline-primary">
            Analyze
          </button>
        </div>
      </div>

      {analysis && (
        <div className="card p-4 shadow-lg">
          <h5 className="text-success">Skills Found</h5>
          <ul>
            {analysis.keywordsFound.length > 0 ? (
              analysis.keywordsFound.map((k, i) => <li key={i}>{k}</li>)
            ) : (
              <li>No keywords found</li>
            )}
          </ul>

          <h5 className="text-danger mt-4">Missing Skills</h5>
          <ul>
            {analysis.missing.length > 0 ? (
              analysis.missing.map((k, i) => <li key={i}>{k}</li>)
            ) : (
              <li>None</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
