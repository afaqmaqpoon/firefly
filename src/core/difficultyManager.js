const difficultySettings = {
  guided: {
    evidenceHintLevel: "high",
    focusPenaltyMultiplier: 0.75,
    consequenceMultiplier: 0.75
  },
  standard: {
    evidenceHintLevel: "medium",
    focusPenaltyMultiplier: 1,
    consequenceMultiplier: 1
  },
  realistic: {
    evidenceHintLevel: "low",
    focusPenaltyMultiplier: 1.35,
    consequenceMultiplier: 1.5
  }
};

export function getDifficultySettings(difficulty) {
  return difficultySettings[difficulty] ?? difficultySettings.standard;
}

export function setDifficulty(gameState, difficulty) {
  if (!difficultySettings[difficulty]) {
    return false;
  }

  gameState.difficulty = difficulty;
  return true;
}
