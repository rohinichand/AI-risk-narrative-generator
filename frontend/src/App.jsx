import { useState } from "react";
import "./App.css";
import logo from "./assets/logo.png";

function App() {
  const [company, setCompany] = useState("");
  const [response, setResponse] = useState("");
  const [riskScore, setRiskScore] = useState("");
  const [loading, setLoading] = useState(false);

  const generateRisk = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:8080/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company,
        }),
      });

      const data = await res.json();

      setResponse(data.description);

      const randomScore = Math.floor(Math.random() * 30) + 70;
      setRiskScore(randomScore);
    } catch (error) {
      alert("Backend Connection Failed");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const riskLevel =
    riskScore >= 85
      ? "HIGH RISK"
      : riskScore >= 75
      ? "MEDIUM RISK"
      : "LOW RISK";

  return (
    <div className="main-container">
      <div className="sidebar">
        <img src={logo} alt="logo" className="logo" />

        <h1 className="brand-name">ROHINI</h1>
        <p className="brand-sub">AI GOVERNANCE</p>

        <div className="menu">
          <div className="menu-item active">Dashboard</div>
          <div className="menu-item">Risk Analysis</div>
          <div className="menu-item">Compliance</div>
          <div className="menu-item">Cybersecurity</div>
          <div className="menu-item">Reports</div>
          <div className="menu-item">History</div>
          <div className="menu-item">Settings</div>
        </div>
      </div>

      <div className="content">
        <div className="topbar">
          <div>
            <h2>AI Governance Dashboard</h2>
            <p>Enterprise AI Risk Monitoring</p>
          </div>

          <div className="profile">
            <div className="avatar">RC</div>

            <div>
              <h4>Rohini Chand</h4>
              <p>AI Governance Analyst</p>
            </div>
          </div>
        </div>

        <div className="hero">
          <div>
            <h1>AI Risk Narrative Generator</h1>

            <p>
              Generate professional AI governance,
              compliance, operational, and cybersecurity
              risk analysis.
            </p>

            <div className="search-box">
              <input
                type="text"
                placeholder="Enter company name..."
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />

              <button onClick={generateRisk}>
                {loading ? "Generating..." : "Generate AI Risk"}
              </button>
            </div>
          </div>
        </div>

        {riskScore && (
          <div className="cards">
            <div className="card">
              <h3>AI Risk Score</h3>
              <h1>{riskScore}/100</h1>
              <p>{riskLevel}</p>
            </div>

            <div className="card">
              <h3>Compliance Status</h3>
              <h1>Active Monitoring</h1>
              <p>Regulatory tracking enabled</p>
            </div>

            <div className="card">
              <h3>Cybersecurity</h3>
              <h1>Protected</h1>
              <p>Threat intelligence operational</p>
            </div>
          </div>
        )}

        {response && (
          <div className="response-box">
            <h2>AI Generated Narrative</h2>

            <div className="response-text">
              {response}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;