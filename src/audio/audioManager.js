const audioFiles = {
  uiClick: "./assets/audio/ui-click.mp3",
  missionComplete: "./assets/audio/mission-complete.mp3",
  warning: "./assets/audio/warning.mp3",
  phoneNotification: "./assets/audio/phone-notification.mp3",
  phoneCall: "./assets/audio/phone-call.mp3",
  officeAmbience: "./assets/audio/office-ambience.mp3",
  homeAmbience: "./assets/audio/home-ambience.mp3",
  travelTransition: "./assets/audio/travel-transition.mp3",
  typing: "./assets/audio/typing.mp3"
};

// Default volumes per sound type
const defaultVolumes = {
  uiClick: 0.35,
  missionComplete: 0.6,
  warning: 0.5,
  phoneNotification: 0.5,
  phoneCall: 0.55,
  officeAmbience: 0.15,
  homeAmbience: 0.15,
  travelTransition: 0.4,
  typing: 0.25
};

export function createAudioManager() {
  const sounds = new Map();
  let enabled = typeof Audio !== "undefined";
  let ambience = null;
  let masterVolume = 1.0;
  let muted = false;

  function getSound(name) {
    if (!enabled || !audioFiles[name]) return null;

    if (!sounds.has(name)) {
      const audio = new Audio(audioFiles[name]);
      audio.preload = "auto";
      audio.volume = (defaultVolumes[name] ?? 0.4) * masterVolume;
      sounds.set(name, audio);
    }

    return sounds.get(name);
  }

  function play(name, options = {}) {
    if (muted) return;
    const sound = getSound(name);
    if (!sound) return;

    try {
      sound.loop = options.loop ?? false;
      sound.currentTime = 0;
      sound.play().catch(() => {});
    } catch {
      enabled = false;
    }
  }

  function playAmbience(name) {
    if (ambience && !ambience.paused) ambience.pause();
    ambience = getSound(name);
    if (!ambience) return;
    ambience.loop = true;
    play(name, { loop: true });
  }

  function setMasterVolume(v) {
    masterVolume = Math.max(0, Math.min(1, v));
    // Apply to all loaded sounds
    for (const [name, audio] of sounds.entries()) {
      audio.volume = (defaultVolumes[name] ?? 0.4) * masterVolume;
    }
  }

  function setMuted(value) {
    muted = !!value;
    if (muted) {
      for (const audio of sounds.values()) audio.pause();
    }
  }

  function isMuted() {
    return muted;
  }

  return {
    play,
    playAmbience,
    setMasterVolume,
    setMuted,
    isMuted,
    playUiClick: () => play("uiClick"),
    playMissionComplete: () => play("missionComplete"),
    playWarning: () => play("warning"),
    playPhoneNotification: () => play("phoneNotification"),
    playPhoneCall: () => play("phoneCall"),
    playTyping: () => play("typing"),
    playTravel: () => play("travelTransition")
  };
}