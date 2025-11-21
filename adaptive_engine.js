// adaptive_engine.js
// Very simple adaptation rules

function updatePlan(payload = {}) {
  // payload: { skill: "chain_rule", score: 0.6 }
  const skill = payload.skill || "unknown";
  const score = Number(payload.score || 0);

  if (isNaN(score)) {
    return { action: "error", message: "Invalid score" };
  }

  if (score < 0.5) {
    return { action: "remediate", message: `Add extra practice and simpler examples for ${skill}` };
  } else if (score > 0.85) {
    return { action: "advance", message: `Promote to next skill after ${skill}` };
  } else {
    return { action: "normal", message: `Continue current plan for ${skill}` };
  }
}

module.exports = { updatePlan };
