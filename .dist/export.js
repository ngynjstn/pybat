// Export the problem bank from ../problems.js to ./problems.json for the Python validator.
const fs = require("fs");
const path = require("path");

const src = fs.readFileSync(path.join(__dirname, "..", "problems.js"), "utf8");
const sets = new Function(src + "; return PROBLEM_SETS;")();
fs.writeFileSync(path.join(__dirname, "problems.json"), JSON.stringify(sets));
console.log("exported", sets.length, "sets,", sets.reduce((n, s) => n + s.problems.length, 0), "problems");
