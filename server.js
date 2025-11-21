// server.js - main entry
const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");
const { PORT, API_PREFIX } = require("./config/constants");

const { runDiagnostic } = require("./services/assessment");
const { generate30DayPlan } = require("./services/curriculum_generator");
const { updatePlan } = require("./services/adaptive_engine");
const { getProblems, gradeAnswer } = require("./services/problem_generator");

const app = express();
app.use(cors({
    origin: "http://127.0.0.1:5500",
}));
app.use(express.json());

// Health
app.get("/", (req, res) => res.json({ message: "AI Edu Copilot Backend running" }));

// Diagnostic
app.post(`${API_PREFIX}/diagnostic`, (req, res) => {
  try {
    const input = req.body || {};
    const out = runDiagnostic(input);
    return res.json({ success: true, ...out });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Generate Plan
app.post(`${API_PREFIX}/generate-plan`, (req, res) => {
  try {
    const profile = req.body || {};
    const out = generate30DayPlan(profile);
    return res.json({ success: true, ...out });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Adaptive update
app.post(`${API_PREFIX}/update-plan`, (req, res) => {
  try {
    const payload = req.body || {};
    const out = updatePlan(payload);
    return res.json({ success: true, action: out });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Get problems for a skill
app.get(`${API_PREFIX}/problems`, (req, res) => {
  const skill = req.query.skill;
  if (!skill) return res.status(400).json({ success: false, error: "skill query param required" });
  const problems = getProblems(skill);
  return res.json({ success: true, problems });
});

// Submit answer / auto-grade
app.post(`${API_PREFIX}/submit-answer`, (req, res) => {
  const { userId, skill, problemId, answer } = req.body || {};
  if (!skill || !problemId || !answer) {
    return res.status(400).json({ success: false, error: "skill, problemId and answer required" });
  }

  // find expected answer
  const problems = getProblems(skill, 10);
  const p = problems.find(x => x.id === problemId);
  if (!p) return res.status(404).json({ success: false, error: "problem not found" });

  const correct = gradeAnswer(p.answer, answer);
  // Here you would save result to DB or user history; for MVP we return result only
  return res.json({ success: true, correct });
});

// Start server
app.listen(PORT, () => {
console.log(`🚀 AI Edu Copilot backend listening on http://127.0.0.1:5000`);

});
