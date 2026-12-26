function getConsequenceTimeValue(consequence) {
  return consequence.day * 1440 + parseTime(consequence.time);
}

function getStateTimeValue(gameState) {
  return gameState.day * 1440 + parseTime(gameState.time);
}

function parseTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function addDelayedConsequence(gameState, consequence) {
  const nextConsequence = {
    id: consequence.id ?? `consequence-${Date.now()}`,
    day: consequence.day ?? gameState.day,
    time: consequence.time ?? gameState.time,
    message: consequence.message ?? "A delayed consequence occurred.",
    focusChange: consequence.focusChange ?? 0,
    stressChange: consequence.stressChange ?? 0
  };

  gameState.delayedConsequences.push(nextConsequence);
  return nextConsequence;
}

export function listDelayedConsequences(gameState) {
  return [...gameState.delayedConsequences];
}

export function processConsequences(gameState, onMessage) {
  const currentTimeValue = getStateTimeValue(gameState);
  const processed = [];

  gameState.delayedConsequences = gameState.delayedConsequences.filter((consequence) => {
    if (getConsequenceTimeValue(consequence) > currentTimeValue) {
      return true;
    }

    gameState.focus = clamp(gameState.focus + consequence.focusChange, 0, 100);
    gameState.stress = clamp(gameState.stress + consequence.stressChange, 0, 100);
    processed.push(consequence);
    return false;
  });

  for (const consequence of processed) {
    onMessage?.(consequence.message);
  }

  return processed;
}
