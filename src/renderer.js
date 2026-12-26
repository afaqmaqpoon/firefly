
import * as THREE from "../node_modules/three/build/three.module.js";
import { createAudioManager } from "./audio/audioManager.js";
import { addDelayedConsequence, processConsequences } from "./core/consequenceQueue.js";
import { buildFinalSkillReport } from "./core/finalReportManager.js";
import { gameState, normalizeGameState } from "./core/gameState.js";
import { createMissionManager } from "./core/missionManager.js";
import { initializeReputation } from "./core/reputationManager.js";
import { deleteSave, loadGame, saveGame, registerSaveableClients } from "./core/saveManager.js";
import { advanceDay, advanceTime } from "./core/timeManager.js";
import { PlayerController } from "./player/playerController.js";
import { HotspotManager } from "./player/hotspotManager.js";
import { SceneManager } from "./scenes/sceneManager.js";
import { createDebugPanel } from "./ui/debugPanel.js";
import { createDialogueUI } from "./ui/dialogueUI.js";
import { createFinalReportUI } from "./ui/finalReportUI.js";
import { createHud } from "./ui/hud.js";
import { createLibraryUI } from "./ui/libraryUI.js";
import { createMissionCompletionUI } from "./ui/missionCompletionUI.js";
import { createPcUI } from "./ui/pcUI.js";
import { createPhoneUI } from "./ui/phoneUI.js";
import { createMainMenu } from "./ui/mainMenu.js";
import { createControlsUI, syncGraphicsButton } from "./ui/controlsUI.js";
import { createSleepTransitionUI } from "./ui/sleepTransitionUI.js";
import { createDesktop } from "./ui/desktop.js";
import { createPauseMenuUI } from "./ui/pauseMenuUI.js";
import { createNotificationManager } from "./ui/notificationManager.js";
import { createJobPortalApp } from "./ui/apps/jobPortal.js";
import { createMailClient } from "./ui/apps/mailClient.js";
import { createMessagesApp } from "./ui/apps/messagesApp.js";
import { createBrowserApp } from "./ui/apps/browser.js";
import { createWorkTools } from "./ui/apps/workTools.js";

// Scene and player
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x10131a);
const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = false;
document.body.appendChild(renderer.domElement);
const travelOverlay = document.createElement("div");
travelOverlay.className = "travel-overlay hidden";
document.body.appendChild(travelOverlay);
scene.add(new THREE.AmbientLight(0xffffff, 0.75));
const keyLight = new THREE.DirectionalLight(0xffffff, 1);
keyLight.position.set(3, 5, 4);
scene.add(keyLight);
normalizeGameState();
initializeReputation(gameState);
gameState.sessionActive = false;

let missionManager = null;
let debugPanel = null;
let gameInitialized = false;
let emailReadWatcher = null;
let targetFov = 70;
const clock = new THREE.Clock();
const MIN_FOV = 35;
const MAX_FOV = 90;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const audioManager = createAudioManager();
window.__audioManager = audioManager;
window.addEventListener("pointerdown", () => audioManager.playUiClick());
const hud = createHud(document.querySelector("#hud"));
const overlayRoot = document.querySelector("#overlay-root");
const dialogueUI = createDialogueUI(overlayRoot);
const missionCompletionUI = createMissionCompletionUI(overlayRoot);
const finalReportUI = createFinalReportUI(overlayRoot);
const libraryUI = createLibraryUI(overlayRoot, gameState, (message) => {
  hud.setStatusMessage(message);
  refreshGameUI();
});
const sleepTransitionUI = createSleepTransitionUI(overlayRoot);
const notificationManager = createNotificationManager(overlayRoot);
window.__notifications = notificationManager;
const phoneUI = createPhoneUI(overlayRoot, {
  openMessages() { openPhoneMessages(); },
  openCalls() { openPhoneCalls(); }
});
const desktop = createDesktop(overlayRoot, {
  onClose() { hud.setStatusMessage("PC closed"); },
  onOpenApp(appId, api) { handleDesktopApp(appId, api); }
});
window.__desktop = desktop;
const pcUI = createPcUI(overlayRoot, {
  openJobPortal() { openJobPortal(); },
  openEmail(title) { openPcEmail(title); },
  openInternalChat() { openWorkPcInternalChat(); },
  openSecureSend() { openWorkPcInternalChat(); }
});
const mailClient = createMailClient();
window.__mailClient = mailClient;
const messagesApp = createMessagesApp();
window.__messagesApp = messagesApp;
const browserApp = createBrowserApp();
window.__browserApp = browserApp;
registerSaveableClients({ mailClient, messagesApp });
const workTools = createWorkTools({
  gameState,
  getMissionManager: () => missionManager,
  onStatus(message) { hud.setStatusMessage(message); refreshGameUI(); },
  onComplete() { refreshGameUI(); }
});
const sceneManager = new SceneManager({ THREE, scene, gameState, hud });
window.__sceneManager = sceneManager;
sceneManager.init();
const playerController = new PlayerController({ THREE, scene, camera, gameState });
const hotspotManager = new HotspotManager({
  THREE, camera, sceneManager, hud, playerController, onInteract: handleInteraction
});
const controlsUI = createControlsUI(overlayRoot, {
  onToggleGraphicsQuality(quality) { setGraphicsQuality(quality); }
});
const pauseMenu = createPauseMenuUI(overlayRoot, {
  onControls() { controlsUI.show(); },
  async onSave() { await saveGame(); hud.setStatusMessage("Game saved"); },
  onMainMenu() { window.location.reload(); }
});

// Display helpers
function refreshGameUI() {
  if (["mission_01_resume", "mission_02_offer", "mission_03_fee"]
    .every((id) => gameState.completedMissions.includes(id))) {
    gameState.officeUnlocked = true;
  }
  hud.update(gameState);
  debugPanel?.render();
}
function syncPlayerToScene() {
  const active = sceneManager.getActiveScene();
  if (!active) return;
  playerController.setSceneData({
    colliders: active.colliders || [],
    roomBounds: active.roomBounds || null,
    spawnPosition: active.spawnPosition || { x: 0, y: 1.6, z: 2 }
  });
}
function applyGraphicsQuality() {
  const high = gameState.graphicsQuality === "high";
  renderer.setPixelRatio(high ? Math.min(window.devicePixelRatio, 2) : 1);
  renderer.shadowMap.enabled = high;
  syncGraphicsButton(gameState.graphicsQuality);
  hud.setStatusMessage(`Graphics set to ${gameState.graphicsQuality}`);
}
function setGraphicsQuality(quality) {
  gameState.graphicsQuality = quality === "high" ? "high" : "low";
  applyGraphicsQuality();
  if (gameState.location === "office") {
    sceneManager.loadOffice();
    audioManager.playAmbience("officeAmbience");
  } else {
    sceneManager.loadHome();
    audioManager.playAmbience("homeAmbience");
  }
  syncPlayerToScene();
  hotspotManager.refresh();
  refreshGameUI();
}
function applyZoom() {
  if (Math.abs(camera.fov - targetFov) < 0.1) return;
  camera.fov += (targetFov - camera.fov) * 0.2;
  camera.updateProjectionMatrix();
}
function notify(title, message, variant = "info", icon = "M", duration = 4500, onClick) {
  notificationManager.push({ title, message, variant, icon, duration, onClick });
}
function banner(number) {
  const el = document.createElement("div");
  el.className = "mission-banner";
  el.textContent = `Mission ${number}`;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add("mission-banner-visible"));
  setTimeout(() => {
    el.classList.remove("mission-banner-visible");
    setTimeout(() => el.remove(), 400);
  }, 2600);
}
window.__showMissionBanner = banner;
function desktopApi(machineType = "home") {
  return {
    showWindow: desktop.showWindow,
    closeWindow: desktop.closeWindow,
    machineType
  };
}
function openDesktop(machine = "home") {
  desktop.open(machine, {
    playerName: gameState.playerName || "User",
    time: gameState.time,
    day: gameState.day
  });
}
function showProcessedConsequences() {
  processConsequences(gameState, (message) => hud.setStatusMessage(message));
}
function runTravelTransition(message, midpoint) {
  audioManager.playTravel();
  travelOverlay.textContent = message;
  travelOverlay.classList.remove("hidden");
  travelOverlay.classList.add("visible");
  window.setTimeout(() => {
    midpoint();
    window.setTimeout(() => {
      travelOverlay.classList.remove("visible");
      window.setTimeout(() => travelOverlay.classList.add("hidden"), 220);
    }, 450);
  }, 350);
}
function buildPlaceholderApp(message) {
  const div = document.createElement("div");
  div.className = "app-placeholder";
  const title = document.createElement("h3");
  title.textContent = message;
  const desc = document.createElement("p");
  desc.textContent = "This app is not available in this chapter.";
  div.append(title, desc);
  return div;
}

// Desktop applications
function handleDesktopApp(appId, api) {
  workTools.setNavigator((next) => handleDesktopApp(next, api));
  switch (appId) {
    case "mail": {
      const workMissionReady = api.machineType === "work" && missionManager &&
        missionManager.isMissionCompleted("mission_03_fee") &&
        (!missionManager.isMissionCompleted("mission_04_fake_hr") ||
         !missionManager.isMissionCompleted("mission_05_invoice") ||
         (missionManager.isMissionCompleted("mission_07_secure_send") &&
          !missionManager.isMissionCompleted("mission_08_vendor_switch")));
      if (workMissionReady) {
        pcUI.open("Work PC");
        openPcEmail("Work PC");
      } else {
        api.showWindow("Mail", mailClient.element);
        mailClient.refresh();
        desktop.setBadge("mail", mailClient.getUnreadCount());
      }
      break;
    }
    case "job-portal": openJobPortalApp(api); break;
    case "library": libraryUI.open(); break;
    case "files": api.showWindow("Files", workTools.openFiles(api.machineType)); break;
    case "chat": api.showWindow("Internal Chat", workTools.openChat()); break;
    case "secure-send": api.showWindow("Secure Send", workTools.openSecureSend()); break;
    case "messages": api.showWindow("Messages", messagesApp.element); messagesApp.refresh(); break;
    case "browser": api.showWindow("Browser", browserApp.element); break;
    default: api.showWindow(appId, buildPlaceholderApp("App unavailable"));
  }
}
function openJobPortal() {
  openDesktop("home");
  handleDesktopApp("job-portal", desktopApi());
}

// Recruitment application
function openJobPortalApp(api) {
  if (!missionManager) {
    api.showWindow("Job Portal", buildPlaceholderApp("Still loading..."));
    return;
  }
  const app = createJobPortalApp({
    isCompleted: () => missionManager.isMissionOneCompleted(),
    onSubmit: ({ choice, formData }) => {
      if (missionManager.isMissionOneCompleted()) return;
      if (!missionManager.startMissionOne()) return;
      if (!missionManager.completeMissionOneWithForm(formData)) return;
      onMissionOneResolved(choice);
      app.refresh();
    }
  });
  api.showWindow("Job Portal", app.element);
}
function onMissionOneResolved(choice) {
  const playerName = gameState.playerName || "there";
  banner(1);
  setTimeout(() => {
    dialogueUI.open("Afaq", choice === "safe"
      ? "Good decision. You shared only the professional information needed for the application."
      : "You shared personal information that an application did not require. Verify what employers genuinely need.", [
      { label: "Continue", onClick() {
        dialogueUI.close();
        setTimeout(() => {
          if (!mailClient.getEmailBySubjectFragment("Application received")) {
            mailClient.addEmail({
              from: "Orion Stack Talent Team",
              fromEmail: "careers@orionstack.com",
              subject: "Application received: Junior Security Analyst",
              timestamp: `Day ${gameState.day}, ${gameState.time}`,
              body: `Hi ${playerName},\n\nThank you for applying for the Junior Security Analyst position at Orion Stack.\n\nWe have received your application and our team will review it shortly. If your profile matches, we will contact you about an interview.\n\nRegards,\nOrion Stack Talent Team`
            });
          }
          notify("New email", "Orion Stack sent you a response.");
          waitForEmailRead("Application received", () => {
            setTimeout(triggerMissionTwo, 5000);
          });
        }, 500);
      }}
    ]);
  }, 3500);
}
function waitForEmailRead(fragment, callback) {
  emailReadWatcher = { fragment, callback, opened: false };
}
function onEmailOpened(email) {
  if (email?.subject === "Congratulations: Job Offer from Orion Stack") {
    missionManager?.recordAction("mission_02_offer", "read_offer_email", "Read the recruitment message");
  }
  if (!emailReadWatcher || !email.subject.includes(emailReadWatcher.fragment)) return;
  const watcher = emailReadWatcher;
  watcher.opened = true;
  setTimeout(() => {
    if (emailReadWatcher !== watcher) return;
    emailReadWatcher = null;
    watcher.callback();
  }, 6000);
}
function onEmailClosed(email) {
  if (!emailReadWatcher || !email.subject.includes(emailReadWatcher.fragment)) return;
  if (!emailReadWatcher.opened) return;
  const cb = emailReadWatcher.callback;
  emailReadWatcher = null;
  cb();
}
window.__onEmailOpened = onEmailOpened;
window.__onEmailClosed = onEmailClosed;

// Mail actions
mailClient.setUnreadListener((count) => {
  desktop.setBadge("mail", count);
  hud.setUnreadMail(count);
});
mailClient.setActionHandler((actionId, email) => {
  if (actionId === "open_attachment" && email?.subject === "Congratulations: Job Offer from Orion Stack") {
    handleMissionTwoUnsafe();
  } else if (actionId === "verify_company") {
    handleMissionTwoSafe(email);
  } else if (actionId === "report_sender") {
    handleMissionTwoReported();
  } else if (actionId === "ignore_email") {
    desktop.closeWindow();
    hud.setStatusMessage("No decision recorded. You can return to the message later.");
  } else if (actionId === "retry_mission_02") {
    if (!missionManager?.resetMission("mission_02_offer")) return;
    missionManager.resetMission("mission_03_fee");
    const saved = mailClient.exportState();
    const remove = new Set(["Congratulations: Job Offer from Orion Stack", "Good instincts", "We need to talk about that attachment"]);
    mailClient.importState({ ...saved, emails: saved.emails.filter((e) => !remove.has(e.subject)) });
    removeScamThread();
    desktop.setBadge("mail", mailClient.getUnreadCount());
    setTimeout(triggerMissionTwo, 500);
  } else if (actionId === "retry_mission_03") {
    if (!missionManager?.resetMission("mission_03_fee")) return;
    removeScamThread();
    const saved = mailClient.exportState();
    mailClient.importState({ ...saved, emails: saved.emails.filter((e) =>
      !["Good catch", "We need to talk about that payment"].includes(e.subject)
    ) });
    desktop.setBadge("mail", mailClient.getUnreadCount());
    setTimeout(triggerMissionThree, 500);
  }
});
function removeScamThread() {
  const saved = messagesApp.exportState();
  messagesApp.importState({ ...saved,
    threads: saved.threads.filter((t) => t.number !== "+92 300 1234567")
  });
  desktop.setBadge("messages", messagesApp.getUnreadCount());
}
function triggerMissionTwo() {
  if (!missionManager?.isMissionCompleted("mission_01_resume")) return;
  if (missionManager.isMissionCompleted("mission_02_offer")) return;
  if (mailClient.getEmailBySubjectFragment("Congratulations: Job Offer")) return;
  const playerName = gameState.playerName || "there";
  mailClient.addEmail({
    from: "Sarah Ahmed",
    fromEmail: "sarah.ahmed@orionstack-careers.com",
    subject: "Congratulations: Job Offer from Orion Stack",
    timestamp: `Day ${gameState.day}, ${gameState.time}`,
    body: `Dear ${playerName},\n\nWe reviewed your application and would like to offer you a Junior Security Analyst position at Orion Stack. The annual package is $180,000 plus relocation support, with a start date within seven days.\n\nPlease review the attached offer letter quickly because other candidates are waiting.\n\nWarm regards,\nSarah Ahmed\nSenior Talent Acquisition\nOrion Stack`,
    actions: [
      { id: "open_attachment", label: "Open Offer_Letter_OrionStack.zip" },
      { id: "verify_company", label: "Verify this sender" },
      { id: "ignore_email", label: "Ignore" }
    ]
  });
  desktop.setBadge("mail", mailClient.getUnreadCount());
  notify("New email", "Sarah Ahmed sent you a message.", "info", "M", 6000, () => {
    openDesktop("home");
    handleDesktopApp("mail", desktopApi());
  });
}
function handleMissionTwoSafe(email) {
  if (!missionManager || missionManager.isMissionCompleted("mission_02_offer")) return;
  if (!missionManager.startMission("mission_02_offer")) return;
  missionManager.recordAction("mission_02_offer", "verified_sender", "Inspected the sender address");
  missionManager.collectEvidence("mission_02_offer", "offer_sender_domain_mismatch");
  dialogueUI.open("Sender Verification", `Sender: ${email?.fromEmail || "Unknown"}\nOfficial Orion Stack domain: orionstack.com\n\nThese domains do not match. Verify through a separate company contact.`, [
    { label: "Report as Phishing", onClick() { dialogueUI.close(); handleMissionTwoReported(); } },
    { label: "Continue Investigating", onClick() { dialogueUI.close(); } }
  ]);
}
function completeMissionTwo(choice) {
  if (!missionManager || missionManager.isMissionCompleted("mission_02_offer")) return false;
  if (!missionManager.startMission("mission_02_offer")) return false;
  if (!missionManager.completeMission("mission_02_offer", choice)) return false;
  banner(2);
  if (choice === "unsafe") {
    desktop.closeWindow();
    showMalwareOverlay();
  }
  setTimeout(() => {
    const safe = choice === "safe";
    mailClient.addEmail({
      from: "Afaq", fromEmail: "afaq@cybermail.com",
      subject: safe ? "Good instincts" : "We need to talk about that attachment",
      timestamp: `Day ${gameState.day}, ${gameState.time}`,
      body: safe
        ? "Good investigation. The recruitment message used an unverified domain. You took time to verify before acting."
        : "The attachment was malicious. This simulation shows why unexpected files should never be opened without verification. You may retry the mission before proceeding.",
      actions: safe ? [] : [{ id: "retry_mission_02", label: "Retry Mission" }]
    });
    desktop.setBadge("mail", mailClient.getUnreadCount());
    notify("New email", "Afaq sent you a follow-up.", safe ? "success" : "warning");
    setTimeout(triggerMissionThree, 6000);
  }, 3000);
  return true;
}
function handleMissionTwoReported() {
  missionManager?.recordAction("mission_02_offer", "reported_sender", "Reported the recruitment message");
  completeMissionTwo("safe");
}
function handleMissionTwoUnsafe() { completeMissionTwo("unsafe"); }
function showMalwareOverlay() {
  const overlay = document.createElement("div");
  overlay.className = "malware-overlay";
  overlay.innerHTML = `
    <div class="malware-content">
      <div class="malware-glitch">SYSTEM COMPROMISED</div>
      <p class="malware-sub">Unauthorized access detected</p>
      <p class="malware-detail">Your files are being encrypted. Funds have been transferred from your linked account.</p>
      <p class="malware-detail">This is a simulation of the risks of executing an unverified attachment.</p>
      <button type="button" class="malware-dismiss">Understood</button>
    </div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("visible"));
  overlay.querySelector(".malware-dismiss").addEventListener("click", () => {
    overlay.classList.remove("visible");
    setTimeout(() => overlay.remove(), 400);
  });
}

// SMS and payment
messagesApp.setActionHandler((action, payload) => {
  const thread = payload?.thread;
  if (thread?.number !== "+92 300 1234567") return;
  if (action === "open_link") {
    missionManager?.recordAction("mission_03_fee", "opened_payment_link", "Opened the payment request");
    openPaymentPage(thread);
  } else if (action === "block") {
    completeMissionThree("safe", thread);
  } else if (action === "report") {
    reportMissionThree();
  }
});
function triggerMissionThree() {
  if (!missionManager?.isMissionCompleted("mission_02_offer")) return;
  if (missionManager.isMissionCompleted("mission_03_fee")) return;
  if (messagesApp.exportState().threads.some((t) => t.number === "+92 300 1234567")) return;
  const thread = messagesApp.addThread({
    number: "+92 300 1234567",
    lastTimestamp: `Day ${gameState.day}, ${gameState.time}`,
    lastPreview: "Dear customer, your recent job application..."
  });
  messagesApp.addMessageToThread(thread.id, {
    from: "sender",
    text: `Dear customer,\n\nYour recent Orion Stack application requires a $50 registration fee to proceed. This payment is fully refundable on your first day.\n\nComplete it within 24 hours or your application will be withdrawn.\n\nClick below to proceed.`,
    timestamp: `Day ${gameState.day}, ${gameState.time}`,
    link: {
      display: "Complete payment: bank-verify-payments.com",
      url: "https://bank-verify-payments.com"
    }
  });
  desktop.setBadge("messages", messagesApp.getUnreadCount());
  notify("New message", "Message from +92 300 1234567", "warning", "S", 5000, () => {
    openDesktop("home");
    desktop.setBadge("messages", 0);
    handleDesktopApp("messages", desktopApi());
  });
}
function buildPaymentPage(onPay) {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <div class="fake-payment-page">
      <h2>Apex Bank Payment Gateway</h2>
      <div class="payment-bank">Secure payment portal</div>
      <div class="payment-amount">$50.00</div>
      <div class="payment-bank">Job application registration fee</div>
      <label class="payment-label">Card Number</label>
      <input type="text" class="payment-input" data-payment-card maxlength="19" placeholder="XXXX XXXX XXXX XXXX" autocomplete="off" />
      <div class="autofill-suggestion" data-payment-autofill>Demo payment card ready</div>
      <label class="payment-label">Expiry</label>
      <input type="text" class="payment-input" data-payment-expiry maxlength="5" placeholder="MM/YY" autocomplete="off" />
      <label class="payment-label">CVV</label>
      <input type="text" class="payment-input" data-payment-cvv maxlength="4" placeholder="XXX" autocomplete="off" />
      <button type="button" class="payment-pay-btn" data-payment-pay>Pay $50.00</button>
      <div class="payment-warning">If you do not pay within 24 hours, your application will be withdrawn.</div>
    </div>`;
  const card = wrapper.querySelector("[data-payment-card]");
  const expiry = wrapper.querySelector("[data-payment-expiry]");
  const cvv = wrapper.querySelector("[data-payment-cvv]");
  const suggestion = wrapper.querySelector("[data-payment-autofill]");
  const autofill = () => {
    card.value = "0000 0000 0000 0000";
    expiry.value = "12/30";
    cvv.value = "000";
    suggestion.classList.remove("visible");
  };
  autofill();
  card.readOnly = true;
  expiry.readOnly = true;
  cvv.readOnly = true;
  card.addEventListener("focus", () => suggestion.classList.add("visible"));
  suggestion.addEventListener("click", autofill);
  wrapper.querySelector("[data-payment-pay]").addEventListener("click", () => {
    if (!card.value.trim() || !expiry.value.trim() || !cvv.value.trim()) {
      alert("Please complete all payment fields.");
      return;
    }
    onPay();
  });
  return wrapper;
}
function openPaymentPage(thread) {
  if (!missionManager || missionManager.isMissionCompleted("mission_03_fee")) return;
  browserApp.loadPage({
    url: "bank-verify-payments.com/job/registration",
    title: "Apex Bank Payment",
    content: buildPaymentPage(() => completeMissionThree("unsafe", thread))
  });
  handleDesktopApp("browser", desktopApi());
}
function completeMissionThree(choice, thread) {
  if (!missionManager || missionManager.isMissionCompleted("mission_03_fee")) return false;
  if (!missionManager.startMission("mission_03_fee")) return false;
  if (choice === "safe") {
    missionManager.recordAction("mission_03_fee", "blocked_sender", "Blocked the message sender");
  }
  if (!missionManager.completeMission("mission_03_fee", choice)) return false;
  banner(3);
  const safe = choice === "safe";
  if (!safe) desktop.closeWindow();
  if (safe) notify("Sender blocked", "You blocked +92 300 1234567", "success", "!", 4000);
  if (!safe && thread?.id) {
    setTimeout(() => {
      messagesApp.addMessageToThread(thread.id, {
        from: "sender",
        text: "The registration payment has been processed. This was a fraudulent request.",
        timestamp: `Day ${gameState.day}, ${gameState.time}`
      });
      desktop.setBadge("messages", messagesApp.getUnreadCount());
    }, 2000);
  }
  setTimeout(() => {
    const playerName = gameState.playerName || "there";
    mailClient.addEmail({
      from: "Afaq", fromEmail: "afaq@cybermail.com",
      subject: safe ? "Good catch" : "We need to talk about that payment",
      timestamp: `Day ${gameState.day}, ${gameState.time}`,
      body: safe
        ? `Hey ${playerName},\n\nWell done blocking the sender. Applicants should not pay third-party registration fees.\n\nAfaq`
        : `Hey ${playerName},\n\nThe $50 payment was part of an advance-fee scam. Verify unusual requests through official contacts. You can retry the mission.\n\nAfaq`,
      actions: safe ? [] : [{ id: "retry_mission_03", label: "Retry Mission" }]
    });
    desktop.setBadge("mail", mailClient.getUnreadCount());
    notify("New email", "Afaq sent you a follow-up.", safe ? "success" : "warning");
  }, safe ? 3000 : 4000);
  return true;
}
function reportMissionThree() {
  if (missionManager?.isMissionCompleted("mission_03_fee")) return;
  if (gameState.storyFlags.sms_scam_reported) {
    hud.setStatusMessage("This sender has already been reported.");
    return;
  }
  gameState.storyFlags.sms_scam_reported = true;
  gameState.confidencePoints += 5;
  notify("Sender reported", "Report submitted for +92 300 1234567", "success", "!", 4000);
  refreshGameUI();
}


// Home and office interactions
function consume(label, energy, hydration, hunger, message) {
  return {
    label,
    onClick() {
      gameState.energy = clamp(gameState.energy + energy, 0, 100);
      gameState.hydration = clamp(gameState.hydration + hydration, 0, 100);
      gameState.hunger = clamp(gameState.hunger + hunger, 0, 100);
      hud.setStatusMessage(message);
      dialogueUI.close();
      refreshGameUI();
    }
  };
}
function openFridge(activeScene) {
  if (activeScene?.getLabel?.() === "Close Fridge") {
    activeScene.toggleFridge?.();
    return;
  }
  activeScene?.toggleFridge?.();
  audioManager.playUiClick();
  dialogueUI.open("Fridge", "Choose something to eat or drink.", [
    consume("Water \u00b7 Hydration +25, Energy +5", 5, 25, 0, "Drank water. Hydration restored."),
    consume("Milk \u00b7 Hydration +20, Energy +10, Hunger -8", 10, 20, -8, "Drank milk. Feeling refreshed."),
    consume("Banana \u00b7 Energy +15, Hunger -18", 15, 0, -18, "Ate a banana. Energy restored."),
    consume("Sandwich \u00b7 Energy +35, Hunger -40", 35, 0, -40, "Ate a sandwich. Energy restored."),
    consume("Apple \u00b7 Energy +10, Hydration +5, Hunger -14", 10, 5, -14, "Ate an apple. Healthy choice."),
    { label: "Cancel", onClick() { dialogueUI.close(); } }
  ]);
}
function openVault(activeScene, interactable) {
  if (interactable.getLabel?.() === "Close Vault") {
    activeScene?.toggleVault?.();
    hud.setStatusMessage("Vault locked");
    return;
  }
  activeScene?.toggleVault?.();
  audioManager.playUiClick();
  dialogueUI.open("Private Vault", "Your secure storage contains personal documents and an emergency fund.", [
    {
      label: gameState.storyFlags.vault_cash_collected
        ? "Emergency cash already collected"
        : "Take Emergency Cash (+$50)",
      onClick() {
        if (!gameState.storyFlags.vault_cash_collected) {
          gameState.storyFlags.vault_cash_collected = true;
          gameState.money += 50;
          hud.setStatusMessage("Took $50 from the vault.");
        } else hud.setStatusMessage("No emergency cash remains.");
        dialogueUI.close();
        refreshGameUI();
      }
    },
    { label: "Review Personal Documents", onClick() {
      hud.setStatusMessage("Personal documents reviewed. Keep sensitive information protected.");
      dialogueUI.close();
    }},
    { label: "Lock Vault", onClick() { activeScene?.toggleVault?.(); dialogueUI.close(); } }
  ]);
}
function handleInteraction(interactable) {
  if (!interactable?.id || !gameInitialized) return;
  const activeScene = sceneManager.getActiveScene();
  switch (interactable.id) {
    case "home-pc":
      activeScene?.flashPcMonitor?.();
      openDesktop("home");
      return;
    case "work-pc":
      activeScene?.flashPcMonitor?.();
      openDesktop("work");
      return;
    case "bed":
      dialogueUI.open("Rest", "Rest until tomorrow morning?", [
        { label: "Sleep", onClick: sleepUntilMorning },
        { label: "Cancel", onClick() { dialogueUI.close(); } }
      ]);
      return;
    case "home-door":
      activeScene?.toggleDoor?.();
      audioManager.playUiClick();
      dialogueUI.open("Travel", "Head to Orion Stack?", [
        { label: "Go to Office", onClick: goToOffice },
        { label: "Stay Home", onClick() { dialogueUI.close(); } }
      ]);
      return;
    case "fridge":
      if (interactable.getLabel?.() === "Close Fridge") activeScene?.toggleFridge?.();
      else openFridge(activeScene);
      return;
    case "private-vault":
      openVault(activeScene, interactable);
      return;
    case "light-switch":
      activeScene?.toggleLight?.();
      audioManager.playUiClick();
      gameState.storyFlags.home_light_on = !gameState.storyFlags.home_light_on;
      hud.setStatusMessage(gameState.storyFlags.home_light_on ? "Lights on" : "Lights off");
      refreshGameUI();
      return;
    case "study-shelf":
    case "policy-board":
      libraryUI.open();
      return;
    case "ceo-door":
      activeScene?.toggleCeoDoor?.();
      audioManager.playUiClick();
      return;
    case "office-door":
      activeScene?.toggleDoor?.();
      audioManager.playUiClick();
      if (missionManager?.isMissionCompleted("mission_09_vishing") &&
          !missionManager.isMissionCompleted("mission_10_tailgate")) {
        showPhysicalMission("mission_10_tailgate", "Entrance already handled.", "Entrance decision submitted.");
      } else {
        dialogueUI.open("Travel", "Return home for the day?", [
          { label: "Go Home", onClick: goHome },
          { label: "Stay at Office", onClick() { dialogueUI.close(); } }
        ]);
      }
      return;
    case "printer-tray":
      activeScene?.runPrinter?.();
      audioManager.playUiClick();
      showPhysicalMission("mission_06_usb", "Printer-area assignment already handled.", "Decision submitted.");
      return;
  }
}
async function sleepUntilMorning() {
  dialogueUI.close();
  const nextDay = gameState.day + 1;
  const originalPitch = playerController.pitch;
  playerController.pitch = -playerController.maxPitch * 0.4;
  playerController.applyCameraOrientation();
  await sleepTransitionUI.play("Good night", `Day ${nextDay}`);
  advanceDay(gameState);
  if (gameState.location === "home") playerController.teleport(-2.0, 1.6, -1.5, Math.PI);
  else { playerController.pitch = originalPitch; playerController.applyCameraOrientation(); }
  saveGame().catch((error) => console.error("Auto-save failed", error));
  showProcessedConsequences();
  hud.setStatusMessage(`Day ${gameState.day} morning`);
  refreshGameUI();
}
function goToOffice() {
  if (!gameState.officeUnlocked) {
    audioManager.playWarning();
    dialogueUI.open("Travel", "You are not scheduled to visit Orion Stack yet. Continue your job search first.");
    return;
  }
  dialogueUI.close();
  runTravelTransition("Travelling to Orion Stack...", () => {
    sceneManager.loadOffice();
    audioManager.playAmbience("officeAmbience");
    syncPlayerToScene();
    hotspotManager.refresh();
    hud.setStatusMessage("Travelled to Orion Stack");
    refreshGameUI();
  });
}
function goHome() {
  dialogueUI.close();
  runTravelTransition("Returning home...", () => {
    sceneManager.loadHome();
    audioManager.playAmbience("homeAmbience");
    syncPlayerToScene();
    hotspotManager.refresh();
    hud.setStatusMessage("Returned home");
    refreshGameUI();
  });
}

// Office assignments
function showPcMission(missionId, completedMessage, submittedMessage) {
  if (!missionManager) return;
  if (missionManager.isMissionCompleted(missionId)) {
    notify("Mail", completedMessage);
    return;
  }
  const mission = missionManager.startMission(missionId);
  if (!mission) { audioManager.playWarning(); return; }
  audioManager.playTyping();
  pcUI.showMission(mission, {
    collectEvidence(id) { return missionManager.collectEvidence(missionId, id); },
    completeMission(choiceId) {
      if (!missionManager.completeMission(missionId, choiceId)) return;
      pcUI.close();
      notify("Mail", submittedMessage);
    }
  });
}
function openPcEmail(title) {
  if (title === "Personal PC") {
    showPcMission("mission_02_offer", "Recruitment message already handled.", "Response submitted.");
    return;
  }
  if (!missionManager?.isMissionCompleted("mission_04_fake_hr")) {
    showPcMission("mission_04_fake_hr", "Work inbox reviewed.", "HR message response submitted.");
  } else if (!missionManager.isMissionCompleted("mission_05_invoice")) {
    showPcMission("mission_05_invoice", "Management request already handled.", "Management response submitted.");
  } else {
    showPcMission("mission_08_vendor_switch", "Vendor details already handled.", "Vendor decision submitted.");
  }
}
function openWorkPcInternalChat() {
  showPcMission("mission_07_secure_send", "File request already handled.", "Transfer decision submitted.");
}
function showPhysicalMission(missionId, completedMessage, submittedMessage) {
  if (!missionManager) { dialogueUI.open("Office", "Assignments are loading."); return; }
  if (missionManager.isMissionCompleted(missionId)) {
    dialogueUI.open("Office", completedMessage);
    return;
  }
  const mission = missionManager.startMission(missionId);
  if (!mission) {
    audioManager.playWarning();
    dialogueUI.open("Office", "No new assignment is available here yet.");
    return;
  }
  audioManager.playTyping();
  pcUI.open("Office Interaction");
  pcUI.showMission(mission, {
    collectEvidence(id) { return missionManager.collectEvidence(missionId, id); },
    completeMission(choiceId) {
      if (!missionManager.completeMission(missionId, choiceId)) return;
      pcUI.close();
      notify("Office", submittedMessage);
      queueChapterEndingIfReady();
    }
  });
}
function openPhoneMessages() {
  if (!missionManager) { phoneUI.showMessage("Messages are loading."); return; }
  if (missionManager.isMissionCompleted("mission_03_fee")) {
    phoneUI.showMessage("This request has already been handled.");
    return;
  }
  const mission = missionManager.startMission("mission_03_fee");
  if (!mission) { phoneUI.showMessage("No message assignment is available yet."); return; }
  audioManager.playPhoneNotification();
  phoneUI.showMission(mission, {
    collectEvidence(id) { return missionManager.collectEvidence(mission.id, id); },
    completeMission(choiceId) {
      if (missionManager.completeMission(mission.id, choiceId)) {
        phoneUI.showMessage("Message decision recorded.");
      }
    }
  });
}
function openPhoneCalls() {
  if (!missionManager) { phoneUI.showMessage("Calls are loading."); return; }
  if (missionManager.isMissionCompleted("mission_09_vishing")) {
    phoneUI.showMessage("This call has already been handled.");
    return;
  }
  const mission = missionManager.startMission("mission_09_vishing");
  if (!mission) { phoneUI.showMessage("No incoming call is available yet."); return; }
  audioManager.playPhoneCall();
  phoneUI.showMission(mission, {
    collectEvidence(id) { return missionManager.collectEvidence(mission.id, id); },
    completeMission(choiceId) {
      if (!missionManager.completeMission(mission.id, choiceId)) return;
      phoneUI.showMessage("Call decision recorded.");
      queueChapterEndingIfReady();
    }
  });
}
function queueChapterEndingIfReady() {
  if (missionManager?.isMissionCompleted("mission_10_tailgate")) triggerChapterEnding();
}
function showFinalReport() {
  gameState.finalReportGenerated = true;
  finalReportUI.show(buildFinalSkillReport(gameState));
  refreshGameUI();
}
function triggerChapterEnding() {
  if (gameState.chapterComplete) {
    if (gameState.finalReportGenerated) showFinalReport();
    return;
  }
  gameState.chapterComplete = true;
  const promotion = gameState.storyFlags.tailgate_security_test_passed === true &&
    (gameState.reputation?.overallTrust ?? 0) >= 0;
  gameState.promotionUnlocked = promotion;
  gameState.storyFlags.promoted_junior_security_analyst = promotion;
  dialogueUI.queueMany([
    { speaker: "Imran", message: promotion
      ? "Your decisions showed sound security judgment and respect for workplace procedure."
      : "You completed this chapter. Review your decisions and continue building good security habits." },
    { speaker: "Assessment", message: promotion
      ? "Promotion Unlocked: Junior Security Analyst"
      : "Promotion not awarded. Your skill report explains what to improve." },
    { speaker: "Coming Soon", message: "Incident Response Dashboard, Chapter 2" },
    { speaker: "Afaq", message: "Review your results. Your choices shaped this outcome." },
    { speaker: "Firefly: The Human Element", message: "Chapter 1 complete. To be continued...", onClose: showFinalReport }
  ]);
  refreshGameUI();
}
function showNpcReaction(name) {
  const responses = {
    uzma: gameState.storyFlags.fake_hr_reported
      ? "Good catch on that HR email. New hires are often targeted first."
      : "Please verify unfamiliar onboarding messages.",
    bilal: gameState.storyFlags.secure_file_sent_correctly
      ? "Thank you for using a separate password channel."
      : "We should keep confidential files and passwords in separate channels.",
    imran: gameState.storyFlags.invoice_ceo_fraud_prevented
      ? "You correctly verified that request instead of relying on authority."
      : "Urgent payments must always follow our normal approval process.",
    security: gameState.storyFlags.usb_handed_to_it && gameState.storyFlags.tailgate_security_test_passed
      ? "You followed our physical security procedures."
      : "Physical security choices affect the whole organization."
  };
  dialogueUI.open(name, responses[name] || "Verify before you trust.");
}

// Debug controls
function ensureOffice() {
  if (gameState.location !== "office") {
    sceneManager.loadOffice();
    syncPlayerToScene();
    hotspotManager.refresh();
  }
}
function debugMission(id, mode, choice = "safe") {
  if (!missionManager) return;
  if (mode === "reset") return missionManager.resetMission(id);
  if (mode === "start" && !["mission_01_resume", "mission_02_offer", "mission_03_fee"].includes(id)) {
    ensureOffice();
  }
  if (mode === "complete") {
    if (!["mission_01_resume", "mission_02_offer", "mission_03_fee"].includes(id)) ensureOffice();
    const result = missionManager.completeMission(id, choice);
    if (result && id === "mission_10_tailgate") queueChapterEndingIfReady();
    return result;
  }
  if (mode === "start") {
    if (id === "mission_02_offer") return triggerMissionTwo();
    if (id === "mission_03_fee") return triggerMissionThree();
    const mission = missionManager.getMission(id);
    if (id === "mission_09_vishing") { phoneUI.open(); openPhoneCalls(); return; }
    if (id === "mission_06_usb" || id === "mission_10_tailgate") {
      return showPhysicalMission(id, "Assignment already completed.", "Decision recorded.");
    }
    if (id === "mission_07_secure_send") {
      openDesktop("work");
      handleDesktopApp("chat", desktopApi("work"));
      return;
    }
    if (id === "mission_01_resume") return openJobPortal();
    pcUI.open("Work PC");
    return showPcMission(id, `${mission?.title} completed.`, "Decision recorded.");
  }
}
const debugActions = {
  addStress() { gameState.stress = clamp(gameState.stress + 10, 0, 100); refreshGameUI(); },
  reduceStress() { gameState.stress = clamp(gameState.stress - 10, 0, 100); refreshGameUI(); },
  reduceFocus() { gameState.focus = clamp(gameState.focus - 10, 0, 100); refreshGameUI(); },
  restoreFocus() { gameState.focus = 100; refreshGameUI(); },
  restoreEnergy() { gameState.energy = 100; refreshGameUI(); },
  reduceEnergy() { gameState.energy = clamp(gameState.energy - 10, 0, 100); refreshGameUI(); },
  restoreenergy() { this.restoreEnergy(); },
  reduceenergy() { this.reduceEnergy(); },
  restoreHydration() { gameState.hydration = 100; refreshGameUI(); },
  reduceHydration() { gameState.hydration = clamp(gameState.hydration - 10, 0, 100); refreshGameUI(); },
  addConfidence() { gameState.confidencePoints += 10; refreshGameUI(); },
  reduceConfidence() { gameState.confidencePoints = Math.max(0, gameState.confidencePoints - 10); refreshGameUI(); },
  unlockOffice() { gameState.officeUnlocked = true; refreshGameUI(); },
  lockOffice() { gameState.officeUnlocked = false; refreshGameUI(); },
  setGraphicsLow() { setGraphicsQuality("low"); },
  setGraphicsHigh() { setGraphicsQuality("high"); },
  advanceTime() { advanceTime(gameState, 60); showProcessedConsequences(); refreshGameUI(); },
  advanceDay() { advanceDay(gameState); showProcessedConsequences(); refreshGameUI(); },
  async saveGame() { await saveGame(); hud.setStatusMessage("Game saved"); refreshGameUI(); },
  async loadGame() {
    const loaded = await loadGame();
    if (!loaded) { hud.setStatusMessage("No save found"); return; }
    if (gameState.location === "office") sceneManager.loadOffice();
    else sceneManager.loadHome();
    syncPlayerToScene(); hotspotManager.refresh(); desktop.applyBadges(); refreshGameUI();
  },
  async deleteSave() { await deleteSave(); hud.setStatusMessage("Save deleted"); },
  addEvidence() { hud.setStatusMessage("Collect clues through the active investigation."); },
  addConsequence() {
    addDelayedConsequence(gameState, {
      day: gameState.day, time: gameState.time,
      message: "Test delayed consequence processed", focusChange: -5, stressChange: 5
    });
  },
  startMissionOne() { debugMission("mission_01_resume", "start"); },
  resetMissionOne() { debugMission("mission_01_resume", "reset"); },
  completeMissionOneSafe() {
    if (!missionManager || missionManager.isMissionOneCompleted()) return;
    missionManager.startMissionOne();
    const result = missionManager.completeMissionOneWithForm({
      fullName: "Test User", email: "test@example.com", phone: "03001234567",
      summary: "", address: "", fatherName: "", dob: "", cnic: "",
      maidenName: "", nationalId: ""
    });
    if (result) onMissionOneResolved("safe");
  },
  completeMissionOneUnsafe() {
    if (!missionManager || missionManager.isMissionOneCompleted()) return;
    missionManager.startMissionOne();
    const result = missionManager.completeMissionOneWithForm({
      fullName: "Test User", email: "test@example.com", phone: "03001234567",
      summary: "", address: "123 Test St", fatherName: "Test", dob: "1990-01-01",
      cnic: "12345-6789012-3", maidenName: "Test", nationalId: "12345-6789012-3"
    });
    if (result) onMissionOneResolved("unsafe");
  },
  startMissionTwo() { triggerMissionTwo(); },
  completeMissionTwoSafe() { handleMissionTwoReported(); },
  completeMissionTwoUnsafe() { handleMissionTwoUnsafe(); },
  resetMissionTwo() { debugMission("mission_02_offer", "reset"); },
  startMissionThree() { triggerMissionThree(); },
  completeMissionThreeSafe() {
    const thread = messagesApp.exportState().threads.find((t) => t.number === "+92 300 1234567");
    completeMissionThree("safe", thread);
  },
  completeMissionThreeUnsafe() {
    const thread = messagesApp.exportState().threads.find((t) => t.number === "+92 300 1234567");
    completeMissionThree("unsafe", thread);
  },
  resetMissionThree() { debugMission("mission_03_fee", "reset"); removeScamThread(); },
  startMissionFour() { debugMission("mission_04_fake_hr", "start"); },
  completeMissionFourSafe() { debugMission("mission_04_fake_hr", "complete", "safe"); },
  completeMissionFourUnsafe() { debugMission("mission_04_fake_hr", "complete", "unsafe"); },
  resetMissionFour() { debugMission("mission_04_fake_hr", "reset"); },
  startMissionFive() { debugMission("mission_05_invoice", "start"); },
  completeMissionFiveSafe() { debugMission("mission_05_invoice", "complete", "safe"); },
  completeMissionFivePartial() { debugMission("mission_05_invoice", "complete", "partial"); },
  completeMissionFiveUnsafe() { debugMission("mission_05_invoice", "complete", "unsafe"); },
  resetMissionFive() { debugMission("mission_05_invoice", "reset"); },
  startMissionSix() { debugMission("mission_06_usb", "start"); },
  completeMissionSixSafe() { debugMission("mission_06_usb", "complete", "safe"); },
  completeMissionSixUnsafe() { debugMission("mission_06_usb", "complete", "unsafe"); },
  resetMissionSix() { debugMission("mission_06_usb", "reset"); },
  startMissionSeven() { debugMission("mission_07_secure_send", "start"); },
  completeMissionSevenSafe() { debugMission("mission_07_secure_send", "complete", "safe"); },
  completeMissionSevenUnsafe() { debugMission("mission_07_secure_send", "complete", "unsafe"); },
  resetMissionSeven() { debugMission("mission_07_secure_send", "reset"); },
  startMissionEight() { debugMission("mission_08_vendor_switch", "start"); },
  completeMissionEightSafe() { debugMission("mission_08_vendor_switch", "complete", "safe"); },
  completeMissionEightUnsafe() { debugMission("mission_08_vendor_switch", "complete", "unsafe"); },
  resetMissionEight() { debugMission("mission_08_vendor_switch", "reset"); },
  startMissionNine() { debugMission("mission_09_vishing", "start"); },
  completeMissionNineSafe() { debugMission("mission_09_vishing", "complete", "safe"); },
  completeMissionNineUnsafe() { debugMission("mission_09_vishing", "complete", "unsafe"); },
  resetMissionNine() { debugMission("mission_09_vishing", "reset"); },
  startMissionTen() { debugMission("mission_10_tailgate", "start"); },
  completeMissionTenSafe() { debugMission("mission_10_tailgate", "complete", "safe"); },
  completeMissionTenUnsafe() { debugMission("mission_10_tailgate", "complete", "unsafe"); },
  resetMissionTen() { debugMission("mission_10_tailgate", "reset"); },
  resetAllMissions() {
    if (!missionManager) return;
    for (const id of Object.keys(missionManager.missions).reverse()) missionManager.resetMission(id);
  },
  triggerChapterEnding() { triggerChapterEnding(); },
  showFinalReport() { showFinalReport(); },
  resetChapterComplete() {
    gameState.chapterComplete = false;
    gameState.promotionUnlocked = false;
    gameState.finalReportGenerated = false;
    refreshGameUI();
  },
  addTestSafeOutcomes() {
    Object.assign(gameState.storyFlags, {
      fake_hr_reported: true, secure_file_sent_correctly: true,
      invoice_ceo_fraud_prevented: true, usb_handed_to_it: true,
      tailgate_security_test_passed: true, vishing_callback_verified: true,
      vendor_switch_verified: true
    });
    gameState.reputation.overallTrust += 10;
    refreshGameUI();
  },
  addTestUnsafeOutcomes() {
    Object.assign(gameState.storyFlags, {
      submitted_credentials_fake_hr: true, simulated_data_leak_flag: true,
      paid_fake_invoice: true, inserted_unknown_usb: true,
      tailgate_allowed: true, provided_password_to_vishing_caller: true
    });
    gameState.reputation.overallTrust -= 10;
    refreshGameUI();
  },
  npcUzma() { showNpcReaction("uzma"); },
  npcBilal() { showNpcReaction("bilal"); },
  npcImran() { showNpcReaction("imran"); },
  npcSecurity() { showNpcReaction("security"); }
};

// Start and continue
function animate() {
  const delta = Math.min(clock.getDelta(), 0.1);
  if (!pauseMenu.isOpen()) {
    playerController.update(delta);
    sceneManager.update(delta, clock.elapsedTime);
    applyZoom();
  }
  hotspotManager.update();
  renderer.render(scene, camera);
}
async function initializeGame() {
  missionManager = await createMissionManager({
    gameState, hud, dialogueUI, refreshGameUI,
    onMissionComplete(summary) {
      audioManager.playMissionComplete();
      missionCompletionUI.show(summary);
    }
  });
  debugPanel = createDebugPanel(overlayRoot, gameState, debugActions);
  applyGraphicsQuality();
  syncPlayerToScene();
  hotspotManager.refresh();
  refreshGameUI();
  renderer.setAnimationLoop(animate);
  gameState.sessionActive = true;
}
async function startGame(config) {
  if (gameInitialized) return;
  gameInitialized = true;
  gameState.playerName = config.name;
  gameState.difficulty = config.difficulty || "standard";
  gameState.isNewGame = true;
  await initializeGame();
  audioManager.playAmbience("homeAmbience");
  const playerName = gameState.playerName || "there";
  mailClient.addEmail({
    from: "Afaq", fromEmail: "afaq@cybermail.com",
    subject: "Heard you're job hunting",
    timestamp: `Day ${gameState.day}, ${gameState.time}`,
    body: `Hey ${playerName},\n\nI heard you're looking for a cybersecurity role. Orion Stack has posted a Junior Security Analyst position.\n\nUse the Job Portal on your PC to apply. Read the form and share only the information truly required.\n\nAfaq`
  });
  desktop.setBadge("mail", mailClient.getUnreadCount());
  hud.setUnreadMail(mailClient.getUnreadCount());
  notify("New email", "Afaq sent you a message.", "info", "M", 3000, () => {
    openDesktop("home");
    handleDesktopApp("mail", desktopApi());
  });
}
async function continueGame(saveData) {
  if (gameInitialized) return;
  gameInitialized = true;
  Object.assign(gameState, saveData);
  normalizeGameState();
  initializeReputation(gameState);
  if (gameState.location === "office") {
    sceneManager.loadOffice();
    audioManager.playAmbience("officeAmbience");
  } else {
    sceneManager.loadHome();
    audioManager.playAmbience("homeAmbience");
  }
  await initializeGame();
  desktop.applyBadges();
  hud.setUnreadMail(mailClient.getUnreadCount());
  if (missionManager.isMissionCompleted("mission_01_resume") &&
      !missionManager.isMissionCompleted("mission_02_offer") &&
      !mailClient.getEmailBySubjectFragment("Congratulations: Job Offer")) {
    if (mailClient.getEmailBySubjectFragment("Application received")) {
      waitForEmailRead("Application received", () => setTimeout(triggerMissionTwo, 1200));
    } else setTimeout(triggerMissionTwo, 1200);
  }
  if (missionManager.isMissionCompleted("mission_02_offer") &&
      !missionManager.isMissionCompleted("mission_03_fee")) {
    setTimeout(triggerMissionThree, 1200);
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    createMainMenu({ onNewGame: startGame, onContinue: continueGame });
  });
} else createMainMenu({ onNewGame: startGame, onContinue: continueGame });

// Input and resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
window.setInterval(() => {
  if (gameInitialized && desktop.isOpen()) desktop.updateClock(gameState.time, gameState.day);
}, 1000);
window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const tag = document.activeElement?.tagName;
  if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) && event.key !== "Escape") return;
  if (pauseMenu.isOpen() && event.key !== "Escape") return;
  if (window.__inputBlocked && event.key !== "Escape") return;
  if (key === "1") { controlsUI.toggle(); return; }
  if (key === "p") { phoneUI.toggle(); return; }
  if (key === "`" || event.key === "F12") {
    event.preventDefault(); debugPanel?.toggle(); return;
  }
  if (key === "arrowleft") { playerController.yaw += 0.15; playerController.applyCameraOrientation(); event.preventDefault(); return; }
  if (key === "arrowright") { playerController.yaw -= 0.15; playerController.applyCameraOrientation(); event.preventDefault(); return; }
  if (key === "arrowup") { playerController.pitch = Math.min(playerController.maxPitch, playerController.pitch + 0.1); playerController.applyCameraOrientation(); event.preventDefault(); return; }
  if (key === "arrowdown") { playerController.pitch = Math.max(playerController.minPitch, playerController.pitch - 0.1); playerController.applyCameraOrientation(); event.preventDefault(); return; }
  if (event.ctrlKey && (key === "+" || key === "=")) { event.preventDefault(); targetFov = Math.max(MIN_FOV, targetFov - 5); return; }
  if (event.ctrlKey && (key === "-" || key === "_")) { event.preventDefault(); targetFov = Math.min(MAX_FOV, targetFov + 5); return; }
  if (key === "e" && !event.repeat) { hotspotManager.interactWithHovered(); return; }
  if (event.key !== "Escape") return;
  event.preventDefault();
  if (controlsUI.isVisible()) { controlsUI.hide(); return; }
  if (pauseMenu.isOpen()) { pauseMenu.close(); return; }
  if (document.querySelector(".dialogue-overlay:not(.hidden)")) { dialogueUI.close(); return; }
  if (document.querySelector(".mission-complete-overlay.visible")) { missionCompletionUI.close(); return; }
  if (document.querySelector(".final-report-overlay.visible")) { finalReportUI.close(); return; }
  if (document.querySelector(".malware-overlay.visible")) return;
  if (document.querySelector(".library-overlay:not(.hidden)")) { libraryUI.close(); return; }
  if (document.querySelector(".phone-overlay:not(.hidden)")) { phoneUI.close(); return; }
  if (document.querySelector(".debug-overlay:not(.hidden)")) { debugPanel?.toggle(); return; }
  if (document.querySelector(".pc-overlay:not(.hidden)")) { pcUI.close(); return; }
  if (desktop.isOpen()) {
    if (desktop.isWindowOpen()) desktop.closeWindow();
    else desktop.close();
    return;
  }
  if (gameInitialized) {
    playerController.moveForward = false;
    playerController.moveBackward = false;
    playerController.moveLeft = false;
    playerController.moveRight = false;
    playerController.edgeScrollActive = false;
    pauseMenu.open();
  }
});
window.addEventListener("keydown", (event) => {
  if (!gameInitialized || ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
  if (pauseMenu.isOpen() && event.key !== "Escape") return;
  const key = event.key.toLowerCase();
  if (key === "h") {
    sceneManager.loadHome();
    syncPlayerToScene(); hotspotManager.refresh(); refreshGameUI();
  }
  if (key === "o") {
    sceneManager.loadOffice();
    syncPlayerToScene(); hotspotManager.refresh(); refreshGameUI();
  }
});
