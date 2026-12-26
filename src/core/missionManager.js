
import { addDelayedConsequence } from "./consequenceQueue.js";
import {
  decreaseReputation,
  increaseReputation
} from "./reputationManager.js";

const missionPaths = {
  mission_01_resume: "./src/data/missions/mission_01_resume.json",
  mission_02_offer: "./src/data/missions/mission_02_offer.json",
  mission_03_fee: "./src/data/missions/mission_03_fee.json",
  mission_04_fake_hr: "./src/data/missions/mission_04_fake_hr.json",
  mission_05_invoice: "./src/data/missions/mission_05_invoice.json",
  mission_06_usb: "./src/data/missions/mission_06_usb.json",
  mission_07_secure_send: "./src/data/missions/mission_07_secure_send.json",
  mission_08_vendor_switch: "./src/data/missions/mission_08_vendor_switch.json",
  mission_09_vishing: "./src/data/missions/mission_09_vishing.json",
  mission_10_tailgate: "./src/data/missions/mission_10_tailgate.json"
};

const missionPresentation = {
  mission_01_resume: {
    title: "Your Application",
    briefing: "A new position is listed on the Job Portal. Review the application and decide what to share."
  },
  mission_02_offer: {
    title: "A Message from Recruitment",
    briefing: "A message about your application has arrived. Read it carefully and choose what to do next."
  },
  mission_03_fee: {
    title: "One More Requirement",
    briefing: "A text message about your application is waiting. Review the request before responding."
  },
  mission_04_fake_hr: {
    title: "First Day Inbox",
    briefing: "A message is waiting in your work inbox. Review it and decide whether any action is needed."
  },
  mission_05_invoice: {
    title: "A Request from Upstairs",
    briefing: "A request has arrived from management. Check the details before deciding how to handle it."
  },
  mission_06_usb: {
    title: "By the Printer",
    briefing: "You notice an item near the shared printer. Decide what to do with it."
  },
  mission_07_secure_send: {
    title: "Bilal's File",
    briefing: "Bilal has asked you for a client document. Review the file and decide how to send it."
  },
  mission_08_vendor_switch: {
    title: "Updated Payment Details",
    briefing: "A supplier has sent updated information. Review the request before changing any records."
  },
  mission_09_vishing: {
    title: "An Incoming Call",
    briefing: "The office phone is ringing. Listen to the caller and decide how to respond."
  },
  mission_10_tailgate: {
    title: "At the Entrance",
    briefing: "Someone needs assistance near the office entrance. Decide how to respond."
  }
};

const nextObjectives = {
  mission_01_resume: "Check your personal inbox for a response.",
  mission_02_offer: "Check your messages when a new notification arrives.",
  mission_03_fee: "Visit Orion Stack when you are ready.",
  mission_04_fake_hr: "Continue reviewing your work inbox.",
  mission_05_invoice: "Explore the shared printer area.",
  mission_06_usb: "Check your team messages at your workstation.",
  mission_07_secure_send: "Review new messages on your work PC.",
  mission_08_vendor_switch: "Continue your workday and check incoming calls.",
  mission_09_vishing: "Head toward the office entrance.",
  mission_10_tailgate: "Review your final assessment."
};

function loadMissionJson(path) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();

    request.overrideMimeType("application/json");
    request.open("GET", path, true);

    request.onload = () => {
      if (
        request.status === 0 ||
        (request.status >= 200 && request.status < 300)
      ) {
        try {
          resolve(JSON.parse(request.responseText));
        } catch (error) {
          reject(
            new Error(`Invalid mission JSON: ${path}`, {
              cause: error
            })
          );
        }
      } else {
        reject(
          new Error(
            `Unable to load mission data: ${request.status}`
          )
        );
      }
    };

    request.onerror = () => {
      reject(
        new Error(`Unable to load mission data: ${path}`)
      );
    };

    request.send();
  });
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function prerequisitesMet(state, mission) {
  return (mission.requires ?? []).every(
    (id) => state.completedMissions.includes(id)
  );
}

function getDebriefText(mission, outcome) {
  if (outcome === "safe") {
    return mission.debrief?.safeText ?? "Decision recorded.";
  }

  if (outcome === "partial") {
    return mission.debrief?.partialText ?? "Decision recorded.";
  }

  return mission.debrief?.unsafeText ?? "Decision recorded.";
}

function applyReputation(state, updates = {}) {
  for (const [key, amount] of Object.entries(updates)) {
    if (amount >= 0) {
      increaseReputation(state, key, amount);
    } else {
      decreaseReputation(state, key, Math.abs(amount));
    }
  }
}

function applySkills(state, updates = {}) {
  state.finalSkillStats ??= {};

  for (const [key, amount] of Object.entries(updates)) {
    state.finalSkillStats[key] =
      (state.finalSkillStats[key] ?? 0) + amount;
  }
}

export async function createMissionManager({
  gameState,
  hud,
  dialogueUI,
  refreshGameUI,
  onMissionComplete
}) {
  const entries = await Promise.all(
    Object.entries(missionPaths).map(async ([id, path]) => {
      const raw = await loadMissionJson(path);
      const presentation = missionPresentation[id] ?? {};

      return [
        id,
        {
          ...raw,
          title: presentation.title ?? raw.title,
          briefing: raw.briefing
            ? {
                ...raw.briefing,
                text: presentation.briefing ?? raw.briefing.text
              }
            : null
        }
      ];
    })
  );

  const missions = Object.fromEntries(entries);

  gameState.missionProgress ??= {};
  gameState.missionEffects ??= {};
  gameState.collectedEvidence ??= [];
  gameState.delayedConsequences ??= [];

  function getMission(id) {
    return missions[id] ?? null;
  }

  function isMissionCompleted(id) {
    return gameState.completedMissions.includes(id);
  }

  function getProgress(id) {
    const progress = gameState.missionProgress?.[id];

    return progress
      ? {
          ...progress,
          actions: [...(progress.actions ?? [])]
        }
      : null;
  }

  // Investigation actions

  function recordAction(missionId, actionId, label) {
    const mission = getMission(missionId);

    if (!mission || isMissionCompleted(missionId)) {
      return false;
    }

    gameState.missionProgress ??= {};

    const progress = gameState.missionProgress[missionId] ??= {
      status: "available",
      actions: []
    };

    progress.actions ??= [];

    if (
      progress.actions.some(
        (action) => action.id === actionId
      )
    ) {
      return false;
    }

    progress.actions.push({
      id: actionId,
      label: label || "Action completed",
      day: gameState.day,
      time: gameState.time
    });

    refreshGameUI();
    return true;
  }

  // Mission activation

  function startMission(missionId) {
    const mission = getMission(missionId);

    if (!mission) {
      hud.setStatusMessage("Mission data missing.");
      return null;
    }

    if (isMissionCompleted(missionId)) {
      hud.setStatusMessage(
        `${mission.title} is already completed.`
      );
      return null;
    }

    if (!prerequisitesMet(gameState, mission)) {
      hud.setStatusMessage(
        "Complete your current assignment first."
      );
      return null;
    }

    if (
      mission.location &&
      gameState.location !== mission.location
    ) {
      hud.setStatusMessage(
        `This activity is available at ${mission.location}.`
      );
      return null;
    }

    const alreadyActive =
      gameState.activeMission === missionId;

    gameState.activeMission = missionId;
    gameState.missionProgress ??= {};

    const progress = gameState.missionProgress[missionId] ??= {
      status: "available",
      actions: []
    };

    progress.status = "active";

    if (!alreadyActive) {
      hud.setStatusMessage(`${mission.title} started`);

      if (
        mission.briefing &&
        ![
          "mission_01_resume",
          "mission_02_offer",
          "mission_03_fee"
        ].includes(missionId)
      ) {
        dialogueUI.open(
          mission.briefing.speaker,
          mission.briefing.text
        );
      }
    }

    refreshGameUI();
    return mission;
  }

  // Evidence collection

  function collectEvidence(missionId, evidenceId) {
    const mission = getMission(missionId);

    if (
      !mission ||
      isMissionCompleted(missionId) ||
      !prerequisitesMet(gameState, mission)
    ) {
      return false;
    }

    const evidence = mission.evidenceItems?.find(
      (item) => item.id === evidenceId
    );

    if (!evidence) {
      return false;
    }

    if (
      gameState.collectedEvidence.some(
        (item) => item.id === evidenceId
      )
    ) {
      hud.setStatusMessage("Clue already recorded.");
      return false;
    }

    gameState.collectedEvidence.push({
      ...evidence,
      missionId
    });

    recordAction(
      missionId,
      `evidence:${evidenceId}`,
      `Examined: ${evidence.title}`
    );

    hud.setStatusMessage(
      `Clue recorded: ${evidence.title}`
    );

    refreshGameUI();
    return true;
  }

  // Mission outcome

  function completeMission(missionId, choiceId) {
    const mission = getMission(missionId);

    if (!mission || isMissionCompleted(missionId)) {
      return null;
    }

    if (!prerequisitesMet(gameState, mission)) {
      hud.setStatusMessage(
        "Complete earlier assignments first."
      );
      return null;
    }

    if (
      mission.location &&
      gameState.location !== mission.location
    ) {
      hud.setStatusMessage(
        `This activity is available at ${mission.location}.`
      );
      return null;
    }

    const choice = mission.choices?.find(
      (item) => item.id === choiceId
    );

    const consequence =
      choice && mission.consequences?.[choice.type];

    if (!consequence) {
      return null;
    }

    const before = {
      focus: gameState.focus,
      stress: gameState.stress,
      money: gameState.money,
      confidence: gameState.confidencePoints
    };

    gameState.focus = clamp(
      gameState.focus + (consequence.focusChange ?? 0),
      0,
      100
    );

    gameState.stress = clamp(
      gameState.stress + (consequence.stressChange ?? 0),
      0,
      100
    );

    gameState.money = Math.max(
      0,
      gameState.money + (consequence.moneyChange ?? 0)
    );

    gameState.confidencePoints = Math.max(
      0,
      gameState.confidencePoints +
        (consequence.confidenceChange ?? 0)
    );

    gameState.storyFlags ??= {};

    Object.assign(
      gameState.storyFlags,
      consequence.storyFlags ?? {}
    );

    applyReputation(
      gameState,
      consequence.reputation
    );

    applySkills(
      gameState,
      consequence.skillStats
    );

    // Immediate effects for mission retry

    gameState.missionEffects ??= {};

    gameState.missionEffects[missionId] = {
      focusDelta: gameState.focus - before.focus,
      stressDelta: gameState.stress - before.stress,
      moneyDelta: gameState.money - before.money,
      confidenceDelta:
        gameState.confidencePoints - before.confidence,
      reputation: {
        ...(consequence.reputation ?? {})
      },
      skills: {
        ...(consequence.skillStats ?? {})
      }
    };

    // Delayed consequences

    if (consequence.delayedConsequence) {
      const delayed = consequence.delayedConsequence;

      addDelayedConsequence(gameState, {
        id: delayed.id,
        day:
          gameState.day + (delayed.delayDays ?? 0),
        time: delayed.time ?? gameState.time,
        message: delayed.message,
        focusChange: delayed.focusChange ?? 0,
        stressChange: delayed.stressChange ?? 0
      });
    }

    if (missionId === "mission_03_fee") {
      gameState.officeUnlocked = true;
    }

    gameState.completedMissions.push(missionId);
    gameState.activeMission = null;

    const progress =
      gameState.missionProgress?.[missionId];

    if (progress) {
      progress.status = "completed";
      progress.outcome = choice.type;
    }

    hud.setStatusMessage(
      consequence.hudMessage
    );

    onMissionComplete?.({
      title: mission.title,
      outcome: choice.type,
      skillsUpdated: Object.entries(
        consequence.skillStats ?? {}
      )
        .map(
          ([name, amount]) =>
            `${name}: ${amount >= 0 ? "+" : ""}${amount}`
        )
        .join(", "),
      reputationChange:
        consequence.reputation?.overallTrust ?? 0,
      confidenceChange:
        gameState.missionEffects[missionId].confidenceDelta,
      moneyChange:
        gameState.missionEffects[missionId].moneyDelta,
      consequenceSummary: consequence.hudMessage,
      nextObjective:
        nextObjectives[missionId] ??
        "Continue the story."
    });

    if (missionId !== "mission_01_resume") {
      dialogueUI.open(
        mission.debrief?.speaker ?? "Mentor",
        getDebriefText(mission, choice.type)
      );
    }

    refreshGameUI();
    return choice;
  }

  // Application form

  function completeMissionOneWithForm(formData) {
    const sensitiveFieldsFilled = [
      formData.address?.trim(),
      formData.maidenName?.trim(),
      formData.dob?.trim(),
      formData.nationalId?.trim()
    ].filter(Boolean).length;

    return completeMission(
      "mission_01_resume",
      sensitiveFieldsFilled ? "unsafe" : "safe"
    );
  }

  // Mission retry

  function resetMission(missionId) {
    const mission = getMission(missionId);

    if (!mission) {
      return false;
    }

    const dependent = Object.values(missions).find(
      (item) =>
        item.requires?.includes(missionId) &&
        isMissionCompleted(item.id)
    );

    if (dependent) {
      hud.setStatusMessage(
        `Finish or reset ${dependent.title} first.`
      );
      return false;
    }

    if (isMissionCompleted(missionId)) {
      const effect =
        gameState.missionEffects?.[missionId];

      if (!effect) {
        hud.setStatusMessage(
          "This saved result predates retry tracking. Start a new game to test a different outcome."
        );
        return false;
      }

      gameState.focus = clamp(
        gameState.focus - effect.focusDelta,
        0,
        100
      );

      gameState.stress = clamp(
        gameState.stress - effect.stressDelta,
        0,
        100
      );

      gameState.money = Math.max(
        0,
        gameState.money - effect.moneyDelta
      );

      gameState.confidencePoints = Math.max(
        0,
        gameState.confidencePoints -
          (effect.confidenceDelta ?? 0)
      );

      for (
        const [key, amount]
        of Object.entries(effect.reputation ?? {})
      ) {
        gameState.reputation[key] =
          (gameState.reputation[key] ?? 0) - amount;
      }

      for (
        const [key, amount]
        of Object.entries(effect.skills ?? {})
      ) {
        gameState.finalSkillStats[key] =
          (gameState.finalSkillStats[key] ?? 0) - amount;
      }

      delete gameState.missionEffects[missionId];
    }

    gameState.completedMissions =
      gameState.completedMissions.filter(
        (id) => id !== missionId
      );

    if (gameState.activeMission === missionId) {
      gameState.activeMission = null;
    }

    gameState.collectedEvidence =
      gameState.collectedEvidence.filter(
        (item) => item.missionId !== missionId
      );

    delete gameState.missionProgress?.[missionId];

    for (
      const consequence
      of Object.values(mission.consequences ?? {})
    ) {
      for (
        const flag
        of Object.keys(consequence.storyFlags ?? {})
      ) {
        delete gameState.storyFlags[flag];
      }

      if (consequence.delayedConsequence) {
        gameState.delayedConsequences =
          gameState.delayedConsequences.filter(
            (item) =>
              item.id !==
              consequence.delayedConsequence.id
          );
      }
    }

    if (
      [
        "mission_01_resume",
        "mission_02_offer",
        "mission_03_fee"
      ].includes(missionId)
    ) {
      gameState.officeUnlocked = [
        "mission_01_resume",
        "mission_02_offer",
        "mission_03_fee"
      ].every(isMissionCompleted);
    }

    if (missionId === "mission_10_tailgate") {
      gameState.chapterComplete = false;
      gameState.finalReportGenerated = false;
      gameState.promotionUnlocked = false;
    }

    hud.setStatusMessage(
      `${mission.title} reset`
    );

    refreshGameUI();
    return true;
  }

  return {
    missions,
    missionOne: missions.mission_01_resume,
    getMission,
    getProgress,
    recordAction,
    collectEvidence,
    completeMission,
    completeMissionOne:
      completeMissionOneWithForm,
    completeMissionOneWithForm,
    isMissionCompleted,
    isMissionOneCompleted() {
      return isMissionCompleted(
        "mission_01_resume"
      );
    },
    startMission,
    startMissionOne() {
      return startMission(
        "mission_01_resume"
      );
    },
    resetMission,
    resetMissionOne() {
      return resetMission(
        "mission_01_resume"
      );
    }
  };
}
