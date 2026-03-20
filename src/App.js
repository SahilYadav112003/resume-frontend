import React, { useState } from "react";
import axios from "axios";

function App() {
  const [jd, setJd] = useState("");
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!jd || files.length === 0) {
      alert("Please enter JD and select at least one resume");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("jd", jd);

    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }

    try {
      const res = await axios.post(
        "https://ai-resume-grading.onrender.com/analyze",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setResults(res.data.results);
    } catch (err) {
      console.error(err);
      alert("Error analyzing resumes. Make sure backend is live!");
    }

    setLoading(false);
  };

  // Add new files to existing files array
  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    // Prevent duplicates
    const newFiles = selectedFiles.filter(
      (file) => !files.some((f) => f.name === file.name)
    );
    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
  };

  // Remove a file from selected list
  const handleRemoveFile = (index) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "40px",
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#1a73e8" }}>
          AI Resume Analyzer
        </h1>
        <p style={{ textAlign: "center", color: "#555" }}>
          Upload multiple resumes and analyze them against a Job Description
        </p>

        <textarea
          placeholder="Paste Job Description"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          rows={6}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            resize: "vertical",
            fontSize: "15px",
          }}
        />

        <br />
        <br />

        <input
          type="file"
          multiple
          onChange={handleFileChange}
          style={{
            display: "block",
            marginBottom: "10px",
            fontSize: "15px",
          }}
        />

        {files.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <strong>Selected files:</strong>
            <ul>
              {files.map((file, idx) => (
                <li key={idx}>
                  {file.name}{" "}
                  <button
                    onClick={() => handleRemoveFile(idx)}
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      padding: "2px 6px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: "#1a73e8",
            color: "#fff",
            fontSize: "16px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {results.length > 0 && (
          <div style={{ marginTop: "30px", overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "14px",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#1a73e8", color: "#fff" }}>
                  <th style={{ padding: "10px" }}>Name</th>
                  <th style={{ padding: "10px" }}>Score</th>
                  <th style={{ padding: "10px" }}>Decision</th>
                  <th style={{ padding: "10px" }}>Matched Skills</th>
                  <th style={{ padding: "10px" }}>Missing Skills</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr
                    key={i}
                    style={{
                      backgroundColor: i % 2 === 0 ? "#f7f9fc" : "#fff",
                      textAlign: "center",
                    }}
                  >
                    <td style={{ padding: "8px" }}>{r.name}</td>
                    <td style={{ padding: "8px" }}>{r.score}</td>
                    <td
                      style={{
                        padding: "8px",
                        fontWeight: "bold",
                        color:
                          r.decision === "Fit"
                            ? "green"
                            : r.decision === "Moderate"
                            ? "orange"
                            : "red",
                      }}
                    >
                      {r.decision}
                    </td>
                    <td style={{ padding: "8px" }}>
                      {r.matched_skills.join(", ")}
                    </td>
                    <td style={{ padding: "8px" }}>
                      {r.missing_skills.join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p style={{ textAlign: "center", marginTop: "20px", color: "#888" }}>
        &copy; 2026 Resume Analyzer
      </p>
    </div>
  );
}

export default App;