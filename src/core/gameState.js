
const defaultReputation = {
  mentor: 0,
  afaq: 0,
  uzma: 0,
  bilal: 0,
  imran: 0,
  itSecurity: 0,
  overallTrust: 0
};

const defaultSkills = {
  analysis: 0,
  communication: 0,
  professionalism: 0,
  resilience: 0,
  privacy: 0,
  verification: 0,
  phishing: 0,
  paymentSafety: 0,
  physicalSecurity: 0,
  dataProtection: 0,
  vishing: 0
};

export const gameState = {
  playerName: "",
  rankTitle: "Entry Applicant",
  focus: 100,
  stress: 0,
  money: 500,
  day: 1,
  time: "08:00",
  location: "home",
  difficulty: "standard",
  graphicsQuality: "low",
  energy: 100,
  hunger: 0,
  hydration: 100,
  confidencePoints: 0,
  officeUnlocked: false,
  chapterComplete: false,
  finalReportGenerated: false,
  promotionUnlocked: false,
  completedLibraryTopics: [],
  completedSelfTests: [],
  completedMissions: [],
  activeMission: null,
  collectedEvidence: [],
  missionProgress: {},
  missionEffects: {},
  storyFlags: {},
  delayedConsequences: [],
  needsProgress: {
    focus: 0,
    stress: 0,
    energy: 0,
    hunger: 0,
    hydration: 0
  },
  reputation: { ...defaultReputation },
  finalSkillStats: { ...defaultSkills }
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function numeric(value, fallback) {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : fallback;
}

export function setLocation(location) {
  gameState.location = location;
}

export function normalizeGameState() {
  gameState.playerName ??= "Afaq";
  gameState.rankTitle ??= "Entry Applicant";
  gameState.day = Math.max(
    1,
    Math.floor(numeric(gameState.day, 1))
  );

  gameState.time = /^\d{2}:\d{2}$/.test(
    gameState.time ?? ""
  )
    ? gameState.time
    : "08:00";

  gameState.location =
    gameState.location === "office" ? "office" : "home";

  gameState.difficulty ??= "standard";
  gameState.graphicsQuality ??= "low";

  for (const [key, fallback] of Object.entries({
    focus: 100,
    stress: 0,
    energy: 100,
    hunger: 0,
    hydration: 100
  })) {
    gameState[key] = clamp(
      numeric(gameState[key], fallback),
      0,
      100
    );
  }

  gameState.money = Math.max(
    0,
    numeric(gameState.money, 500)
  );

  gameState.confidencePoints = Math.max(
    0,
    numeric(gameState.confidencePoints, 0)
  );

  for (const key of [
    "completedLibraryTopics",
    "completedSelfTests",
    "completedMissions",
    "collectedEvidence",
    "delayedConsequences"
  ]) {
    if (!Array.isArray(gameState[key])) {
      gameState[key] = [];
    }
  }

  gameState.completedMissions = [
    ...new Set(gameState.completedMissions)
  ];

  gameState.activeMission ??= null;
  gameState.missionProgress ??= {};
  gameState.missionEffects ??= {};
  gameState.storyFlags ??= {};
  gameState.reputation ??= {};
  gameState.finalSkillStats ??= {};
  gameState.needsProgress ??= {};

  for (
    const [key, fallback]
    of Object.entries(defaultReputation)
  ) {
    gameState.reputation[key] = numeric(
      gameState.reputation[key],
      fallback
    );
  }

  for (
    const [key, fallback]
    of Object.entries(defaultSkills)
  ) {
    gameState.finalSkillStats[key] = numeric(
      gameState.finalSkillStats[key],
      fallback
    );
  }

  for (const key of [
    "focus",
    "stress",
    "energy",
    "hunger",
    "hydration"
  ]) {
    gameState.needsProgress[key] = clamp(
      numeric(gameState.needsProgress[key], 0),
      0,
      0.999999
    );
  }

  for (const key of [
    "officeUnlocked",
    "chapterComplete",
    "finalReportGenerated",
    "promotionUnlocked"
  ]) {
    gameState[key] = Boolean(gameState[key]);
  }

  return gameState;
}

export function applyGameState(savedState) {
  if (
    !savedState ||
    typeof savedState !== "object"
  ) {
    return gameState;
  }

  Object.assign(gameState, savedState);

  return normalizeGameState();
}
