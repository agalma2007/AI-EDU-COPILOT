// problem_generator.js
// Template-based sample problems and a tiny grader using mathjs

const math = require("mathjs");

const POOL = {
  chain_rule: [
    { id: "chain_1", prompt: "Differentiate sin(x^2)", answer: "2*x*cos(x^2)" },
    { id: "chain_2", prompt: "Differentiate e^(3*x^2)", answer: "6*x*e^(3*x^2)" }
  ],
  power_rule: [
    { id: "power_1", prompt: "Differentiate x^3", answer: "3*x^2" },
    { id: "power_2", prompt: "Differentiate 5*x^4", answer: "20*x^3" }
  ],
  limits: [
    { id: "lim_1", prompt: "Compute lim x->0 (sin x)/x", answer: "1" }
  ],
  implicit_diff: [
    { id: "imp_1", prompt: "Differentiate implicitly: x^2 + y^2 = 1 (find dy/dx)", answer: "-x/y" }
  ],
  integrals: [
    { id: "int_1", prompt: "Compute ∫0^1 x dx", answer: "1/2" }
  ]
};

function getProblems(skill, n=3) {
  const arr = POOL[skill] || [];
  return arr.slice(0, n);
}

function gradeAnswer(expectedExpr, studentExpr) {
  // try symbolic comparison using mathjs by simplifying difference
  try {
    const x = math.parse("x");
    const expected = math.simplify(math.parse(expectedExpr));
    const student = math.simplify(math.parse(studentExpr));
    // compare simplified forms (string compare is naive but good for simple cases)
    return expected.toString() === student.toString();
  } catch (e) {
    // fallback: numeric check at random points
    try {
      const fexp = math.compile(expectedExpr);
      const fstu = math.compile(studentExpr);
      const testPoints = [0, 1, 2, 3, -1, 0.5];
      for (const v of testPoints) {
        const ev = Number(fexp.evaluate({x: v}));
        const sv = Number(fstu.evaluate({x: v}));
        if (Math.abs(ev - sv) > 1e-6) return false;
      }
      return true;
    } catch (err) {
      return false;
    }
  }
}

module.exports = { getProblems, gradeAnswer };
