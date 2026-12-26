const missionLabels = {
  mission_01_resume: "Mission 1",
  mission_02_offer: "Mission 2",
  mission_03_fee: "Mission 3",
  mission_04_fake_hr: "Mission 4",
  mission_05_invoice: "Mission 5",
  mission_06_usb: "Mission 6",
  mission_07_secure_send: "Mission 7",
  mission_08_vendor_switch: "Mission 8",
  mission_09_vishing: "Mission 9",
  mission_10_tailgate: "Mission 10"
};

function hasFlag(gameState, flag) {
  return Boolean(gameState.storyFlags?.[flag]);
}

function clampScore(score) {
  return Math.max(0, Math.min(100, score));
}

function ratingFor(score) {
  if (score >= 75) {
    return "Excellent Judgement";
  }

  if (score >= 45) {
    return "Developing Analyst";
  }

  return "High-Risk Behaviour";
}

function evidenceScore(gameState, missionIds) {
  const count = gameState.collectedEvidence.filter((item) => missionIds.includes(item.missionId)).length;
  return Math.min(20, count * 4);
}

function makeSkill(name, score, explanation, relatedMissions) {
  const finalScore = clampScore(score);
  return {
    name,
    score: finalScore,
    rating: ratingFor(finalScore),
    explanation,
    relatedMissions: relatedMissions.map((id) => missionLabels[id] ?? id)
  };
}

export function buildFinalSkillReport(gameState) {
  const phishingSafe = hasFlag(gameState, "fake_offer_verified") || hasFlag(gameState, "fake_hr_reported");
  const phishingUnsafe = hasFlag(gameState, "opened_fake_offer_attachment") || hasFlag(gameState, "submitted_credentials_fake_hr");
  const paymentSafe =
    hasFlag(gameState, "verification_fee_refused") ||
    hasFlag(gameState, "invoice_ceo_fraud_prevented") ||
    hasFlag(gameState, "vendor_switch_verified");
  const paymentUnsafe =
    hasFlag(gameState, "paid_fake_verification_fee") ||
    hasFlag(gameState, "paid_fake_invoice") ||
    hasFlag(gameState, "vendor_bank_details_changed_without_verification");
  const physicalSafe = hasFlag(gameState, "usb_handed_to_it") || hasFlag(gameState, "tailgate_security_test_passed");
  const physicalUnsafe = hasFlag(gameState, "inserted_unknown_usb") || hasFlag(gameState, "tailgate_allowed");
  const trust = gameState.reputation?.overallTrust ?? 0;

  const skills = [
    makeSkill(
      "Phishing Awareness",
      50 + (phishingSafe ? 25 : 0) - (phishingUnsafe ? 25 : 0) + evidenceScore(gameState, ["mission_02_offer", "mission_04_fake_hr"]),
      "This measures how well the player inspected fake job offers and HR portal messages before trusting links or attachments.",
      ["mission_02_offer", "mission_04_fake_hr"]
    ),
    makeSkill(
      "Payment Fraud Defence",
      50 + (paymentSafe ? 25 : 0) - (paymentUnsafe ? 30 : 0) + evidenceScore(gameState, ["mission_03_fee", "mission_05_invoice", "mission_08_vendor_switch"]),
      "This reflects resistance to fee scams, CEO fraud, and vendor bank-detail changes. Real payment security depends on independent verification.",
      ["mission_03_fee", "mission_05_invoice", "mission_08_vendor_switch"]
    ),
    makeSkill(
      "Vishing Defence",
      50 + (hasFlag(gameState, "vishing_callback_verified") ? 30 : 0) - (hasFlag(gameState, "provided_password_to_vishing_caller") ? 35 : 0) + evidenceScore(gameState, ["mission_09_vishing"]),
      "This evaluates callback discipline when a caller asks for credentials under pressure.",
      ["mission_09_vishing"]
    ),
    makeSkill(
      "Data Protection",
      50 + (hasFlag(gameState, "secure_file_sent_correctly") ? 30 : 0) - (hasFlag(gameState, "simulated_data_leak_flag") ? 35 : 0) + evidenceScore(gameState, ["mission_07_secure_send"]),
      "This checks whether sensitive files and passwords were protected through separate, secure channels.",
      ["mission_07_secure_send"]
    ),
    makeSkill(
      "Physical Security",
      50 + (physicalSafe ? 25 : 0) - (physicalUnsafe ? 30 : 0) + evidenceScore(gameState, ["mission_06_usb", "mission_10_tailgate"]),
      "This covers USB baiting and tailgating. Physical security mistakes can quickly become cyber incidents.",
      ["mission_06_usb", "mission_10_tailgate"]
    ),
    makeSkill(
      "Verification Discipline",
      45 + Math.min(30, gameState.collectedEvidence.length * 2) + Math.min(20, gameState.confidencePoints / 2),
      "This measures evidence collection, careful review, and the habit of verifying before acting across the chapter.",
      Object.keys(missionLabels)
    ),
    makeSkill(
      "Incident Reporting",
      50 +
        (hasFlag(gameState, "fake_hr_reported") ? 15 : 0) +
        (hasFlag(gameState, "usb_handed_to_it") ? 15 : 0) +
        (hasFlag(gameState, "fake_offer_verified") ? 10 : 0),
      "This reflects whether suspicious events were escalated to HR, IT, or official contacts instead of handled privately.",
      ["mission_04_fake_hr", "mission_06_usb", "mission_02_offer"]
    ),
    makeSkill(
      "Professional Trust",
      50 + trust * 2 - (gameState.delayedConsequences.length * 3),
      "This summarizes reputation and major unsafe outcomes. Professional trust grows when the player protects people, data, and process.",
      Object.keys(missionLabels)
    )
  ];

  const averageScore = Math.round(skills.reduce((sum, skill) => sum + skill.score, 0) / skills.length);
  const strengths = skills
    .filter((skill) => skill.score >= 75)
    .map((skill) => skill.name)
    .slice(0, 4);
  const areasToImprove = skills
    .filter((skill) => skill.score < 75)
    .sort((a, b) => a.score - b.score)
    .map((skill) => skill.name)
    .slice(0, 4);

  return {
    title: "Final Skill Report",
    overallScore: averageScore,
    overallRating: ratingFor(averageScore),
    skills,
    strengths: strengths.length > 0 ? strengths : ["Evidence collection", "Training completion"],
    areasToImprove: areasToImprove.length > 0 ? areasToImprove : ["Continue practicing under pressure"],
    chapterSummary:
      "Day Zero tested job-search safety, workplace phishing, payment verification, secure file handling, voice phishing, and physical security. The score is based on mission decisions, evidence collected, reputation, story flags, and delayed consequences.",
    completedMissions: gameState.completedMissions.length,
    confidencePoints: gameState.confidencePoints
  };
}

export function buildFinalSkillReportPlaceholder(gameState) {
  return buildFinalSkillReport(gameState);
}
