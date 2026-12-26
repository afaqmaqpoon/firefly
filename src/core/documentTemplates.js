
const SUMMARY =
  "Motivated entry-level cybersecurity professional with an interest in security monitoring, threat analysis, and protecting digital systems. Eager to develop practical skills and contribute to a professional security team.";

function cleanName(value) {
  const candidate = String(value ?? "")
    .trim()
    .replace(/\s+/g, " ");

  return candidate || "Applicant";
}

export function getProfessionalSummary() {
  return SUMMARY;
}

export function getGeneratedDocuments(playerName) {
  const name = cleanName(playerName);

  return [
    {
      id: "resume.pdf",
      label: "Resume.pdf",
      type: "PERSONAL",
      description:
        "Prepared application resume with a professional summary.",
      body: `${name.toUpperCase()}
Aspiring Cybersecurity Professional

PROFESSIONAL SUMMARY
${SUMMARY}

AREAS OF INTEREST
Security monitoring, threat analysis, phishing awareness, incident response

REFERENCES
Available upon request.`
    },
    {
      id: "cover_letter.txt",
      label: "Cover_Letter.txt",
      type: "PERSONAL",
      description:
        "Draft cover letter for the Junior Security Analyst vacancy.",
      body: `Dear Hiring Team,

My name is ${name}. I am applying for the Junior Security Analyst position at Orion Stack. I am interested in cybersecurity, investigating suspicious activity, and helping teams keep their systems and information secure.

I would welcome the opportunity to learn from your team and contribute to day-to-day security operations.

Sincerely,
${name}`
    },
    {
      id: "career_profile.txt",
      label: "Career_Profile.txt",
      type: "PERSONAL",
      description:
        "A short professional profile for applications.",
      body: `CAREER PROFILE

Applicant: ${name}
Target role: Junior Security Analyst

${SUMMARY}`
    },
    {
      id: "budget.txt",
      label: "Monthly_Budget.txt",
      type: "PRIVATE",
      description:
        "Personal budget notes unrelated to recruitment applications.",
      body: `PERSONAL NOTES

Keep private financial details out of job application forms.`
    }
  ];
}
