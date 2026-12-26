
import { processConsequences } from "./consequenceQueue.js";

const REAL_SECONDS_PER_GAME_MINUTE = 2;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function parseTime(time) {
  const [hours, minutes] = (
    time || "08:00"
  ).split(":").map(Number);

  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(minutes)
  ) {
    return 480;
  }

  return clamp(
    hours * 60 + minutes,
    0,
    1439
  );
}

function formatTime(totalMinutes) {
  const hours = Math.floor(
    totalMinutes / 60
  ).toString().padStart(2, "0");

  const minutes = Math.floor(
    totalMinutes % 60
  ).toString().padStart(2, "0");

  return `${hours}:${minutes}`;
}

function applyRate(state, key, ratePerHour, minutes) {
  state.needsProgress ??= {};

  const previous =
    state.needsProgress[key] ?? 0;

  const total =
    previous +
    Math.abs(ratePerHour) * minutes / 60;

  const whole = Math.floor(total + 1e-9);

  state.needsProgress[key] =
    total - whole;

  const direction = Math.sign(ratePerHour);

  state[key] = clamp(
    state[key] + whole * direction,
    0,
    100
  );
}

// Player needs

export function updateFatigue(state, minutes) {
  const elapsed = Math.max(
    0,
    Number(minutes) || 0
  );

  if (!elapsed) return;

  applyRate(state, "hunger", 5, elapsed);
  applyRate(state, "hydration", -7, elapsed);
  applyRate(state, "energy", -4, elapsed);
  applyRate(state, "focus", -3, elapsed);

  const strained =
    state.energy < 35 ||
    state.hydration < 35 ||
    state.hunger > 65;

  if (strained) {
    applyRate(state, "focus", -4, elapsed);
    applyRate(state, "stress", 4, elapsed);
  } else if (state.stress > 75) {
    applyRate(state, "focus", -2, elapsed);
  }
}

// Game time

export function advanceTime(state, minutes) {
  const elapsed = Math.max(
    0,
    Math.floor(Number(minutes) || 0)
  );

  if (!elapsed) {
    return getCurrentTime(state);
  }

  const total =
    parseTime(state.time) + elapsed;

  state.day += Math.floor(total / 1440);

  state.time = formatTime(
    total % 1440
  );

  updateFatigue(state, elapsed);

  return getCurrentTime(state);
}

// Sleep

export function advanceDay(state) {
  state.day += 1;
  state.time = "08:00";

  state.focus = clamp(
    state.focus + 45,
    0,
    100
  );

  state.stress = clamp(
    state.stress - 20,
    0,
    100
  );

  state.energy = clamp(
    state.energy + 70,
    0,
    100
  );

  state.hunger = clamp(
    state.hunger + 12,
    0,
    100
  );

  state.hydration = clamp(
    state.hydration - 12,
    0,
    100
  );

  return getCurrentTime(state);
}

export function getCurrentTime(state) {
  return {
    day: state.day,
    time: state.time
  };
}

// Clock

export function startGameClock(state, onTick) {
  let stopped = false;

  const timer = window.setInterval(() => {
    if (
      stopped ||
      document.hidden ||
      !state.sessionActive
    ) {
      return;
    }

    if (
      document.querySelector(
        ".ff-pause-overlay:not(.hidden)"
      )
    ) {
      return;
    }

    if (state.chapterComplete) return;

    advanceTime(state, 1);

    const consequences =
      processConsequences(state);

    onTick?.({
      ...getCurrentTime(state),
      consequences
    });

  }, REAL_SECONDS_PER_GAME_MINUTE * 1000);

  return {
    stop() {
      stopped = true;
      window.clearInterval(timer);
    }
  };
}
