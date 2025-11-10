const fs = require("node:fs");
const path = require("node:path");

const flagsPath = path.join(__dirname, "..", "flags.json");

function getFlag(key, fallback) {
  const definitions = JSON.parse(fs.readFileSync(flagsPath, "utf8"));
  const definition = definitions.find((flag) => flag.key === key);

  if (!definition) {
    return fallback;
  }

  if (definition.rollout <= 0) {
    return false;
  }

  if (definition.rollout >= 100) {
    return true;
  }

  return Math.random() * 100 < definition.rollout;
}

module.exports = { getFlag };
