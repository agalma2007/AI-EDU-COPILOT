// assessment.js
// Simple diagnostic: returns mastery vector and learning_style
const DEFAULT_MASTERY = {
  limits: 0.7,
  continuity: 0.6,
  power_rule: 0.85,
  chain_rule: 0.35,
  implicit_diff: 0.4,
  integrals: 0.5
};

function runDiagnostic(input = {}) {
  // input may contain answers, learning_style, or partial mastery
  // For MVP: if input.mastery provided, use it, else return default
  const mastery = input.mastery || DEFAULT_MASTERY;
  const learning_style = input.learning_style || { visual: 0.7, verbal: 0.2, kinesthetic: 0.1 };

  // Optionally compute from answers (placeholder)
  // if answers provided, apply simple scoring: count correct boolean answers
  if (input.answers && Array.isArray(input.answers) && input.answers.length) {
    // naive: assume answers are 0/1 for mapped skills — just perturb mastery
    const adj = { ...mastery };
    input.answers.forEach(ans => {
      // ans = { skill: "chain_rule", correct: true }
      if (ans && ans.skill && ans.correct !== undefined && adj[ans.skill] !== undefined) {
        const delta = ans.correct ? 0.08 : -0.12;
        adj[ans.skill] = Math.min(1, Math.max(0, adj[ans.skill] + delta));
      }
    });
    return { mastery: adj, learning_style };
  }

  return { mastery, learning_style };
}

module.exports = { runDiagnostic };
