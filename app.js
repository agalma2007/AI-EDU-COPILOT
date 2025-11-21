// Frontend JS for AI Edu Copilot (works with Express backend at 127.0.0.1:4000)
const API = "http://127.0.0.1:5000/api";

const btnDiag = document.getElementById("btnDiag");
const btnDiagCustom = document.getElementById("btnDiagCustom");
const diagOut = document.getElementById("diagOut");
const btnGen = document.getElementById("btnGen");
const planGrid = document.getElementById("planGrid");
const btnClear = document.getElementById("btnClear");
const updateForm = document.getElementById("updateForm");
const updateOut = document.getElementById("updateOut");

btnDiag.addEventListener("click", async () => {
  diagOut.textContent = "Running diagnostic...";
  try {
    const res = await fetch(API + "/diagnostic", { 
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({})
    });
    const data = await res.json();
    diagOut.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    diagOut.textContent = "Error: " + (err.message || err);
  }
});

btnDiagCustom.addEventListener("click", async () => {
  diagOut.textContent = "Running diagnostic with custom profile...";
  const payload = {
    mastery: {  },
    learning_style: { visual: 0.8, verbal: 0.15, kinesthetic: 0.05 }
  };
  try {
    const res = await fetch(API + "/diagnostic", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    diagOut.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    diagOut.textContent = "Error: " + (err.message || err);
  }
});

btnGen.addEventListener("click", async () => {
  planGrid.innerHTML = "<div class='plan-card'>Generating plan…</div>";
  const profile = {
    mastery: { chain_rule: 0.35, implicit_diff: 0.4, limits: 0.7, integrals: 0.5 },
    learning_style: { visual: 0.7, verbal: 0.2 }
  };
  try {
    const res = await fetch(API + "/generate-plan", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(profile)
    });
    const data = await res.json();
    renderPlan(data.plan || data.plan || (data && data.plan) || data);
  } catch (err) {
    planGrid.innerHTML = `<div class='plan-card'>Error: ${err.message || err}</div>`;
  }
});

btnClear.addEventListener("click", () => {
  planGrid.innerHTML = "";
});

function renderPlan(planArray) {
  // planArray expected: [{day:1, target_skill:"chain_rule", items:[...]} , ...]
  if (!planArray || !planArray.length) {
    planGrid.innerHTML = "<div class='plan-card'>No plan returned.</div>";
    return;
  }
  planGrid.innerHTML = "";
  planArray.forEach(day => {
    const card = document.createElement("div");
    card.className = "plan-card";
    const h = document.createElement("h4");
    h.textContent = `Day ${day.day} — ${day.target_skill || day.target || "Topic"}`;
    card.appendChild(h);

    // modality badge if present
    if (day.modality) {
      const b = document.createElement("div");
      b.className = "badge";
      b.textContent = day.modality;
      card.appendChild(b);
    }

    // list items
    const ul = document.createElement("div");
    ul.style.marginTop = "8px";
    (day.items || []).forEach(it => {
      const p = document.createElement("p");
      p.style.margin = "6px 0";
      p.style.fontSize = "14px";
      if (it.type === "practice" && it.problems) {
        p.innerHTML = `<strong>Practice:</strong> ${it.problems.join(" | ")}`;
      } else if (it.type === "reflection" && it.question) {
        p.innerHTML = `<strong>Reflection:</strong> ${it.question}`;
      } else {
        p.innerHTML = `<strong>${capitalize(it.type)}:</strong> ${it.title || it}`;
      }
      ul.appendChild(p);
    });
    card.appendChild(ul);

    planGrid.appendChild(card);
  });
}

function capitalize(s){ return (s && s[0].toUpperCase()+s.slice(1)) || s; }

/* Update form */
updateForm.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const skill = document.getElementById("skillInput").value.trim();
  const score = Number(document.getElementById("scoreInput").value);
  updateOut.textContent = "Submitting update...";
  try {
    const res = await fetch(API + "/update-plan", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ skill, score })
    });
    const data = await res.json();
    updateOut.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    updateOut.textContent = "Error: " + (err.message || err);
  }
});
