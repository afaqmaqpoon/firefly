// generate-audio.js
// Run once: node generate-audio.js
// Creates silent placeholder MP3s so the audio system stops throwing errors.
// Replace them with real audio files later — same names.

const fs = require("fs");
const path = require("path");

const audioDir = path.join(__dirname, "assets", "audio");

// Minimal valid silent MP3 (a fraction of a second of silence)
// This is a real MP3 header with no audible audio content.
const silentMp3 = Buffer.from(
  "//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCA" +
  "gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA" +
  "gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA" +
  "gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA" +
  "gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA" +
  "gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA" +
  "gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA" +
  "gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA" +
  "gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA" +
  "gICAgICAgICAgICAgICAgICAgICAgICAgIC",
  "base64"
);

const files = [
  "ui-click.mp3",
  "mission-complete.mp3",
  "warning.mp3",
  "phone-notification.mp3",
  "phone-call.mp3",
  "office-ambience.mp3",
  "home-ambience.mp3",
  "travel-transition.mp3",
  "typing.mp3"
];

if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}

for (const file of files) {
  const fullPath = path.join(audioDir, file);
  if (!fs.existsSync(fullPath)) {
    fs.writeFileSync(fullPath, silentMp3);
    console.log(`Created: ${file}`);
  } else {
    console.log(`Skipped (already exists): ${file}`);
  }
}

console.log("\nDone. Replace these with real audio files later.");
console.log("Recommended source: https://pixabay.com/sound-effects/");