// curriculum_generator.js
const fs = require("fs");
const path = require("path");

function loadSkillGraph() {
  const p = path.join(__dirname, "..", "models", "skill_graph.json");
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function generate30DayPlan(profile = {}) {
  const mastery = profile.mastery || {};
  const learning_style = profile.learning_style || { visual: 0.6, verbal: 0.3, kinesthetic: 0.1 };
  const graph = loadSkillGraph();
  const skills = graph.skills.map(s => s.id);

  // select weak skills
  const weak = Object.keys(mastery).length
    ? Object.entries(mastery).sort((a,b) => a[1]-b[1]).map(x => x[0])
    : skills.slice(0,3);

  const weakSkills = weak.slice(0, Math.min(3, weak.length));
  const plan = [];

  for (let day=0; day<30; day++) {
    let target;
    if (day < weakSkills.length * 2) {
      target = weakSkills[day % weakSkills.length];
    } else {
      target = skills[day % skills.length];
    }

    const items = [
      { type: "concept", title: `${target} - short explanation`, est_time: 8, modality: learning_style.visual > 0.5 ? "video" : "text" },
      { type: "example", title: `${target} - worked example`, est_time: 7 },
      { type: "practice", problems: [`${target}_p1`, `${target}_p2`], est_time: 20 },
      { type: "reflection", question: `Write 1 sentence to summarise ${target}`, est_time: 5 }
    ];

    plan.push({ day: day + 1, target_skill: target, items });
  }

  return { plan, learning_style };
}

module.exports = { generate30DayPlan };
