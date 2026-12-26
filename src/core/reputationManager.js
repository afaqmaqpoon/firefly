const defaultReputationKeys = [
  "afaq",
  "uzma",
  "bilal",
  "imran",
  "itSecurity",
  "overallTrust"
];

function ensureReputation(gameState, key) {
  if (!gameState.reputation) {
    gameState.reputation = {};
  }

  if (typeof gameState.reputation[key] !== "number") {
    gameState.reputation[key] = 0;
  }
}

export function initializeReputation(gameState) {
  for (const key of defaultReputationKeys) {
    ensureReputation(gameState, key);
  }
}

export function increaseReputation(gameState, key, amount = 1) {
  ensureReputation(gameState, key);
  gameState.reputation[key] += amount;
  return gameState.reputation[key];
}

export function decreaseReputation(gameState, key, amount = 1) {
  ensureReputation(gameState, key);
  gameState.reputation[key] -= amount;
  return gameState.reputation[key];
}

export function getReputation(gameState, key) {
  ensureReputation(gameState, key);
  return gameState.reputation[key];
}
