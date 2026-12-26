
// Library lessons and self-tests

function question(prompt, choices, correctIndex) {
  return { prompt, choices, answer: choices[correctIndex] };
}

export const libraryTopics = [
  {
    id: "personal-data",
    title: "Personal Data Oversharing",
    sections: [
      {
        heading: "Overview and Definition",
        text: `Personal data oversharing refers to the voluntary disclosure of more personal information than is strictly necessary for a given transaction, interaction, or service. In the context of cybersecurity, this is a critical vulnerability. Many users operate under the misconception that the more information they provide, the more legitimate or trustworthy the interaction is. However, in the hands of a malicious actor, every piece of personal data, whether a birthdate, home address, CNIC number, or family information, acts as a puzzle piece. When combined, these pieces can be used to construct a detailed identity profile. Oversharing is not typically a technical exploit; it is often a psychological one. Attackers rely on the user's desire for convenience, trust in perceived authority, or eagerness to secure an opportunity such as a job or loan.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `The primary mechanism used to harvest personal data is the fabrication of legitimate-looking forms and interfaces. Attackers create fake job portals, customer satisfaction surveys, or prize-claim pages specifically to extract sensitive identity details. According to Krombholz et al. [1], social engineers exploit psychological triggers to bypass critical thinking. In cases of oversharing, attackers often leverage the <em>authority</em> trigger (impersonating a company's HR department) or the <em>reward</em> trigger (offering a high-paying job). Users may also fail to read privacy policies or terms of service. By creating a multi-step form that asks for basic details first, such as name and email, the attacker encourages the user to continue filling more sensitive fields, including CNIC and banking details. This resembles a <em>foot-in-the-door</em> technique: the user has already committed time to completing the form. Even if the form is legitimate, the organization collecting the data might lack proper safeguards, leading to exposure in a secondary breach.`
      },
      {
        heading: "Impact and Consequences",
        text: `The ramifications of oversharing are rarely immediate, making the attack particularly difficult to recognize. Once harvested, data may be combined with leaked records or traded in criminal marketplaces. Consequences include highly targeted phishing campaigns (<em>spear-phishing</em>) in which attackers address the victim by name and refer to their actual employer, making messages appear authentic. One of the most serious outcomes is identity theft. With sufficient personal details, criminals may attempt to open accounts, apply for loans, or impersonate the victim. As noted by Tóth et al. [11], the emotional and financial toll of cyber deception can persist while victims work to recover their accounts and correct their records. If the exposed details concern a corporate role, the incident may also put colleagues or an employer at risk.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `The most effective defense is the principle of <em>data minimization</em>. Treat personal data like money and evaluate whether each field is necessary before completing it. An initial job application commonly requires a resume, cover letter, and professional contact details, but it generally does not require a CNIC number, banking information, or a parent's name. More sensitive details might be necessary during legitimate later employment checks, but they should be supplied only through verified processes. Kumaraguru et al. [3] demonstrated the value of education at the <em>teachable moment</em>, when someone is actually making a decision. If a sensitive field is optional, leave it blank. Where security questions are required, use unique, non-public answers stored in a password manager instead of facts easily found online. Verify the requester, inspect the domain, and read the privacy information before submitting. HTTPS protects the connection but does not, by itself, establish that a website is trustworthy.`
      }
    ],
    questions: [
      question("Which of these is a sign of data oversharing?", ["Providing a resume for a job application", "Providing a CNIC number at the initial application stage", "Providing a professional email address"], 1),
      question("What is the core principle behind preventing data oversharing?", ["Data maximization", "Data minimization", "Data prioritization"], 1),
      question("Why is oversharing dangerous even if the website seems legitimate?", ["The website might crash", "The organization may fail to secure the data properly", "The user might forget their password"], 1)
    ]
  },
  {
    id: "fake-offers",
    title: "Fake Job Offers",
    sections: [
      {
        heading: "Overview and Definition",
        text: `Fake job offers are a targeted form of social engineering and phishing in which an attacker impersonates a legitimate recruiter, hiring manager, or corporate entity. Modern job seekers may be financially and emotionally invested in finding employment, making a promising message especially persuasive. Attackers exploit eagerness by presenting opportunities that seem exceptionally attractive: a high salary, minimal qualifications, or an immediate start date. The goal may be to harvest personal and banking information, persuade the victim to send money, or deploy malicious software on the victim's device.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `The attack often begins with a carefully written email or direct message. An attacker may impersonate a known business or create a look-alike domain, such as <code>@techcorp-careers.com</code> instead of <code>@techcorp.com</code>. The message may include an offer letter or onboarding package as an attachment. Tóth et al. [11] emphasize that phishing frequently uses emotional triggers: the apparent reward creates excitement, while an artificial deadline increases urgency. The attachment could be a ZIP archive containing malicious executables or a document with unsafe active content. Opening a ZIP file alone does not necessarily run malware, but executing an unfamiliar file inside it may compromise a computer. In other variations, the attacker provides a link to a counterfeit onboarding portal asking for bank-account information under the pretext of direct-deposit setup. Marshall et al. [7] note that attackers adapt their tactics; polished, professional-looking messages may be more convincing than poorly written scams.`
      },
      {
        heading: "Impact and Consequences",
        text: `The consequences of a fraudulent job offer can be severe. Running a malicious attachment may install ransomware, which can encrypt important files, or spyware designed to steal information. If the victim supplies personal details, these may be used for future spear-phishing or identity theft. Compromised banking information can enable unauthorized transactions, and some criminals attempt to recruit victims as <em>money mules</em>. Beyond technical and financial damage, being deceived while searching for employment can cause disappointment, loss of confidence, and distrust of online communication. Research on phishing [2] examines the challenges people face when distinguishing convincing deception from ordinary digital messages.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `Detecting a suspicious job offer requires independent verification. Inspect the actual sender email address and its domain, not just the display name or logo. A genuine recruitment process normally includes direct communication and some form of assessment or interview. Be cautious if an unexpected message provides an offer without appropriate hiring steps or pressures you to act immediately. ZIP attachments are not inherently malicious, but unsolicited archives and executable files should not be opened or run without verification. Alsharnouby et al. [2] found that attention to technical indicators such as URLs and domains improves phishing detection. If uncertain, do not rely on phone numbers or links contained in the suspicious message. Visit the company's official website independently and contact recruitment through a verified channel.`
      }
    ],
    questions: [
      question("What is a primary red flag of a fake job offer email?", ["It includes a formal interview schedule", "The sender's domain is slightly misspelled", "It uses professional language"], 1),
      question("Why might attackers send offer letters as ZIP files?", ["To save email storage space", "A ZIP archive can conceal malicious executable files", "Because every employer requires ZIP attachments"], 1),
      question("How should you verify a suspicious job offer?", ["Reply to the email asking if it's real", "Call the company using a number from its official website", "Click the link in the email to check the portal"], 1)
    ]
  },
  {
    id: "verification-fees",
    title: "Payment Verification Fees",
    sections: [
      {
        heading: "Overview and Definition",
        text: `Payment verification fee scams, also called <em>advance-fee fraud</em>, are a common form of financial deception. An attacker demands a relatively small upfront payment, described as a registration fee, verification fee, equipment deposit, or processing charge, before releasing a larger promised benefit. That benefit might be a job offer, a loan, a grant, or a prize. The fraud depends on the victim's desire to obtain the promised reward. In employment scams, a message may claim that payment is necessary for onboarding, activating a company email account, or providing work equipment.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `The request typically arrives through SMS, email, or messaging applications such as WhatsApp. The message first promises progress with a job application and then creates a barrier: payment. To appear legitimate, the sender may provide a sophisticated-looking gateway that imitates a bank or known payment service. The message often imposes an urgent deadline, warning that the job will be withdrawn if the fee is not paid. Krombholz et al. [1] describe the influence of urgency and apparent authority on decision-making. The victim may focus on avoiding the loss of an opportunity rather than evaluating the request. If a fraudulent site asks for card details, those details can be stolen. Some scammers request less recoverable payment methods such as gift cards or cryptocurrency. A statement that the fee is <em>fully refundable</em> does not establish that the request is genuine.`
      },
      {
        heading: "Impact and Consequences",
        text: `The immediate consequence is loss of the registration or verification fee. The larger risk may come from payment details entered into the fake portal: the attacker could attempt unauthorized purchases or other transactions. Students and recent graduates with limited resources may find such losses especially harmful. Some victims feel embarrassed, which can delay reporting the incident to a bank or other authority. In a company environment, a malicious payment link opened on a work computer may also seek workplace credentials or introduce malicious content, creating an organizational risk beyond the individual's financial loss.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `A strong employment-safety rule is: <em>Do not pay an upfront fee to obtain a job.</em> Treat unexpected registration and verification charges as a major warning sign, especially when sent through urgent messages or unfamiliar websites. Do not follow the payment link or enter card information. If the message might concern a real application, contact the employer through its independently verified website or a previously known number. For bank-related requests, use an official bank contact rather than the phone number in a suspicious message. Marshall et al. [7] discuss the value of continuous simulated training in recognizing pressure tactics. Report suspicious messages through the relevant service or security channel and block the sender when appropriate.`
      }
    ],
    questions: [
      question("What is the golden rule regarding employment and money?", ["Always pay registration fees promptly", "You should never have to pay money to get a job", "Fees are normal for remote work setups"], 1),
      question("Which psychological trigger is commonly used in fee scams?", ["Boredom", "Urgency and pressure", "Curiosity"], 1),
      question("If you receive a request for a registration fee, you should:", ["Pay it quickly to secure the job", "Reply with your bank details", "Refuse to pay and verify the request through official channels"], 2)
    ]
  },
  {
    id: "hr-phishing",
    title: "HR Portal Phishing",
    sections: [
      {
        heading: "Overview and Definition",
        text: `HR portal phishing is a targeted form of social engineering often involving <em>spear-phishing</em>. Unlike campaigns sent to many random recipients, spear-phishing can be tailored to a specific person, department, or organization. An attacker impersonates Human Resources or an IT helpdesk, frequently targeting new employees, interns, or workers who may be unfamiliar with internal procedures. New staff want to make a good impression and may be inclined to act quickly on onboarding instructions. The attacker usually aims to steal corporate login details, access confidential employment data, or introduce malware into the workplace.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `The attack often begins shortly after an employee joins the organization. The victim receives an email that appears to come from HR and claims there is an issue with payroll setup, direct-deposit information, or access to a new HR portal. The message asks the user to reset a password or sign in through a link. That link leads to a counterfeit login page resembling the legitimate service. Credentials entered there are captured by the attacker. Krombholz et al. [1] explain how authority and familiarity influence social-engineering responses; employees expect HR to manage onboarding and may not question the request. Attackers may register look-alike domains such as <code>company-hr-portal.com</code> rather than using the official <code>portal.company.com</code>. Kumaraguru et al. [3] emphasize the value of instruction at the exact moment users are deciding whether to trust a link or form.`
      },
      {
        heading: "Impact and Consequences",
        text: `A successful HR phishing attack can harm both employee and employer. Compromised credentials may provide an initial foothold into workplace services. The attacker might attempt to obtain higher privileges, steal employee records and intellectual property, or deploy malware and ransomware. Personal information contained in HR systems can also be exposed. Organizational consequences may include service disruption, incident-response costs, and reputational damage. The employee may experience embarrassment or anxiety and may face disciplinary procedures, depending on the circumstances and workplace policies.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `Defending against HR phishing means verifying the destination and the requester. Examine the complete domain of a login page, not just its logo or visual design. If you receive an unexpected request to reset a password or modify payroll information, avoid following the email link. Open the genuine portal through a trusted bookmark or by manually visiting the official address. When uncertain, contact HR or IT using the internal directory rather than the email's reply details. Alsharnouby et al. [2] emphasize that logos and professional formatting can be copied by attackers, so visual appearance alone is not proof of safety. <strong>HR and IT should never ask you to reveal your password or one-time authentication code.</strong> Report unusual messages through approved channels.`
      }
    ],
    questions: [
      question("What makes new employees a prime target for HR phishing?", ["They are highly experienced", "They are familiar with internal procedures", "They are unfamiliar with official channels and eager to comply"], 2),
      question("What is the safest way to verify an urgent HR request to reset a password?", ["Click the link in the email to see if it's real", "Reply to the email", "Contact HR or IT directly using a known internal number"], 2),
      question("Why is looking at logos not enough to detect phishing?", ["Logos are too small", "Attackers can easily replicate professional formatting and visual cues", "Logos are usually blurred in phishing emails"], 1)
    ]
  },
  {
    id: "ceo-fraud",
    title: "CEO Fraud",
    sections: [
      {
        heading: "Overview and Definition",
        text: `CEO fraud, frequently discussed under <em>Business Email Compromise (BEC)</em>, is a financially damaging form of cybercrime. An attacker impersonates a senior executive such as the CEO, CFO, or managing director to convince an employee to transfer company money or reveal confidential information. Staff in accounting, finance, or HR may be targeted because they can initiate transactions or access sensitive records. The fraud can be carefully researched: attackers may learn executive names, company structure, supplier relationships, and even the writing style used in ordinary internal correspondence.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `The attack usually arrives by email, either through a compromised genuine account or through an address using a deceptive look-alike domain, such as <code>@company-ceo.com</code>. The message presents an urgent and confidential task, perhaps a wire transfer to a new vendor or gift-card purchases for a supposed company event. The sender may insist that the request bypass routine finance procedures and remain secret. Krombholz et al. [1] identify authority, urgency, and secrecy as influential psychological triggers. A junior employee may fear displeasing a superior and act without checking. Tóth et al. [11] examine how emotional pressure and a sense of urgency can reduce careful evaluation of deceptive communications.`
      },
      {
        heading: "Impact and Consequences",
        text: `A successful BEC incident can cause major financial loss, particularly when an employee authorizes a payment through legitimate banking channels. Such transfers can be difficult to reverse after the funds reach the fraudster. In addition to direct loss, companies may suffer reputational damage and weakened trust among customers, suppliers, and shareholders. Employees involved can face workplace investigations, job-related consequences, and significant psychological stress. Executive impersonation may also be used for purposes other than money, including obtaining confidential documents or setting up additional attacks against business partners.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `The strongest defense is consistent financial procedure, regardless of who appears to be asking. A display name is easy to imitate, and even an authentic executive account may be compromised. Examine the full sender address but do not rely on that alone. Apply an independent <strong>call-back rule</strong> to unusual payments, changes in bank details, and requests to buy gift cards. Find the executive's or supplier's number in the established company directory, not inside the suspicious email, and confirm the instruction directly. Follow documented approval and separation-of-duties requirements. Marshall et al. [7] discuss continuous simulated training as a way to maintain vigilance. A healthy security culture supports employees who verify important instructions instead of obeying blindly.`
      }
    ],
    questions: [
      question("What does BEC stand for?", ["Business Email Compromise", "Banking Error Code", "Basic Encryption Cipher"], 0),
      question("Which psychological triggers are most common in CEO fraud?", ["Boredom and fatigue", "Authority, urgency, and secrecy", "Reward and curiosity"], 1),
      question("What is the call-back rule?", ["Calling back the number in the suspicious email", "Independently verifying the request by calling a known, trusted number", "Calling the CEO to apologize"], 1)
    ]
  },
  {
    id: "usb-baiting",
    title: "USB Baiting",
    sections: [
      {
        heading: "Overview and Definition",
        text: `USB baiting is a physical social engineering attack where an attacker intentionally drops malicious USB drives in locations where employees are likely to find them. Common drop locations include parking lots, office lobbies, restrooms, and areas near printers. The attack relies on human curiosity and the natural desire to return lost property. The attacker hopes that an employee will find the drive, connect it to a work computer to identify the owner, and inadvertently expose the computer to malware or hostile hardware behavior. While digital threats dominate security discussions, physical attacks can remain effective, even in environments that believe they are secure or disconnected from the internet. Social engineering research [1] highlights that curiosity about a discovered item can override routine security caution.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `An attacker may label a USB device with tempting or authoritative words such as 'Payroll 2024', 'Confidential', or 'Executive Bonuses'. The label encourages an employee to investigate. A device might contain a malicious executable disguised as a document, use a vulnerability in software that handles removable storage, or exploit poorly configured automatic-execution features. Modern systems often disable ordinary USB autorun, so inserting a normal storage device does not guarantee a program will run. Nevertheless, the risk remains. A payload might be ransomware, spyware that records information, or a remote access trojan (RAT). A more specialized device may be configured as <em>BadUSB</em>, in which the device's firmware causes it to impersonate a keyboard and issue commands as soon as it is connected.`
      },
      {
        heading: "Impact and Consequences",
        text: `A successful USB baiting attack can have serious organizational consequences. If malware encrypts company files, operations may be disrupted and recovery could require significant time and expense. If a remote access tool is introduced, an attacker may obtain a foothold inside the organization rather than attacking only through its external firewall. Possible outcomes include stolen business information, long-term espionage, exposed credentials, and loss of intellectual property. The employee who connected an unauthorized device may be investigated under company security policies. A single physical interaction can therefore undermine several technical safeguards.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `The key rule is straightforward: <strong>Never plug an unknown USB drive into a company or personal computer.</strong> If you find one in a car park or shared office area, do not inspect its files yourself. Follow the organization's procedure and hand it to IT or the Security department without connecting it. Organizations should disable unnecessary automatic execution, restrict or monitor removable devices, and apply endpoint device-control policies. Awareness training matters because employees must recognize that a tempting label may be part of the attack. Hart et al. [8], in the Riskio serious-game framework, highlight the value of learning about physical and behavioral security risks through realistic situations.`
      }
    ],
    questions: [
      question("What should you do with an unfamiliar USB found at work?", ["Plug it in to find the owner", "Hand it to IT or Security without connecting it", "Copy its files to your laptop"], 1),
      question("Why might a USB be labeled 'Confidential'?", ["To make it more tempting to open", "To guarantee it is safe", "To improve its storage capacity"], 0),
      question("A BadUSB-type device may impersonate which device?", ["A keyboard", "A paper notebook", "A desk lamp"], 0)
    ]
  },
  {
    id: "secure-sharing",
    title: "Secure File Sharing",
    sections: [
      {
        heading: "Overview and Definition",
        text: `Secure file sharing is the practice of transmitting sensitive, confidential, or proprietary information while protecting it from unauthorized access. Employees routinely exchange financial documents, client contracts, personal records, and internal files. If information is sent using inappropriate email attachments or unprotected sharing links, it may reach unintended people. Secure sharing uses safeguards such as encryption, access controls, authentication, and recipient verification. A frequent human challenge is not the absence of technology but the mishandling of keys or passwords that protect the data.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `Attackers may exploit mistakes in how employees use otherwise secure sharing systems. For example, a worker might encrypt a confidential document and then send its password in the very same email or chat conversation as the file. Anyone who gains access to that conversation would possess both the protected document and its key. Weak passwords such as '123456' or a company name can also be guessed or attacked. Additional risks include sharing a sensitive file with the wrong person, leaving a public link open, using a service without suitable authentication, or transmitting information across insecure channels. Attackers may not need to defeat a strong encryption algorithm when a compromised account or misconfigured permission already provides access.`
      },
      {
        heading: "Impact and Consequences",
        text: `Insecure sharing can expose customer details, confidential agreements, financial information, and company intellectual property. Depending on the information and applicable jurisdiction, an organization may face mandatory notifications, contractual consequences, regulatory penalties, legal claims, and long-term loss of trust. If code, product plans, or trade secrets are disclosed, competitors or criminals may benefit from proprietary information. A file-sharing mistake can therefore have consequences far beyond the single document that was sent.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `Use an approved secure-transfer service with authentication and appropriate access controls. Verify the intended recipient, check the sharing permissions, and remove access when it is no longer required. Where file encryption and a password are used, follow <strong>key separation</strong>: send the protected document through the approved tool and provide the password through a <em>separate, independently verified</em> channel. For instance, a verified phone call may be suitable for sharing the password. Do not place the password in the same email or chat thread as the file. Use strong, unique passwords rather than predictable words. A separate channel is not sufficient if the person receiving the password has not been verified. Alsharnouby et al. [2] emphasize understanding technical indicators and the context of a security decision.`
      }
    ],
    questions: [
      question("How should an encrypted file and its password be shared?", ["Together in the same message", "Through separate, verified channels", "Publicly so the recipient can find them"], 1),
      question("Which tool is preferable for confidential company files?", ["An approved secure-transfer service", "A public sharing link", "An unknown file-sharing website"], 0),
      question("What should you verify before sending a sensitive file?", ["The recipient's identity and access permissions", "Whether the file looks colorful", "Whether the transfer happens quickly"], 0)
    ]
  },
  {
    id: "vendor-switch",
    title: "Vendor Bank Detail Changes",
    sections: [
      {
        heading: "Overview and Definition",
        text: `Vendor bank-detail change fraud, also called <em>payment redirection fraud</em>, is a targeted form of Business Email Compromise (BEC). An attacker impersonates a supplier, vendor, or business partner that an organization already knows. The objective is to persuade staff to change the vendor's bank account information in the finance or accounting system. Once that change is accepted, the organization may send legitimate invoice payments directly to an attacker-controlled account. This fraud does not require hacking the bank itself; it exploits the employee responsible for keeping payment information accurate.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `The attack may begin with access to a supplier's genuine mailbox or with a carefully chosen look-alike email address. A message sent from the fake or compromised account can contain authentic-looking logos, existing invoice numbers, and the names of known contacts. It claims that the vendor has changed banks or updated payment details for the new financial period. To create pressure, the sender may warn that an upcoming invoice will fail unless the accounts team acts immediately. Krombholz et al. [1] describe how impersonation and urgency can lead people to bypass standard verification. Because a genuine email account can also be compromised, a familiar sender name or address does not guarantee that a change request is legitimate.`
      },
      {
        heading: "Impact and Consequences",
        text: `The main consequence is severe financial loss. The organization pays an invoice but the money goes to the attacker; the real supplier may then request payment again, potentially doubling the cost. This can also damage business relationships and trigger disputes about outstanding invoices. The employee who processed the request may feel responsible and undergo an internal investigation. If the transaction was authorized within the company, banks may be unable to retrieve the transferred funds, leaving the organization to absorb the loss. The incident can also expose weaknesses in the supplier approval process that attackers may target again.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `Never accept a change to vendor banking details based only on an email, even when it appears professional or contains correct invoice references. Follow a formal <strong>callback verification policy</strong>. Contact the vendor using a trusted number already recorded in verified contracts, the approved vendor master, or other established records. <strong>Do not call the number written in the change-request email.</strong> Speak to a known contact and confirm the requested update; document the outcome and obtain any required secondary approval before amending payment details. If the request is fraudulent, alert finance, IT/security, and the bank promptly. Tóth et al. [11] discuss the ongoing need for training as attacker tactics evolve.`
      }
    ],
    questions: [
      question("Which number should you use to verify changed supplier bank details?", ["The number in the request email", "A number from previously verified vendor records", "An unknown mobile number"], 1),
      question("What is the main objective of payment redirection fraud?", ["Make invoice records look neater", "Divert legitimate payments into an attacker's account", "Help suppliers get paid earlier"], 1),
      question("What should happen before changing a vendor's bank account?", ["Independent verification and required approvals", "Immediate action to avoid delay", "A reply to the same email only"], 0)
    ]
  },
  {
    id: "vishing",
    title: "Vishing Calls",
    sections: [
      {
        heading: "Overview and Definition",
        text: `Vishing, short for <em>voice phishing</em>, is social engineering conducted through telephone calls or other voice communications. Where email phishing relies on written messages, vishing uses spoken conversation to create urgency, familiarity, and apparent authority. Attackers may impersonate IT support, HR departments, bank representatives, or government officials. A live caller can adjust the story according to the victim's answers, which can make the interaction feel more convincing than a fixed email. Some attackers use Voice over IP (VoIP) tools to spoof caller IDs so that a call appears to originate from an internal extension or a trusted helpline.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `The attack commonly starts with a call claiming that an account or workplace system is in immediate danger. A supposed IT technician might say a server has crashed and ask for corporate login credentials to repair it. A fake bank representative might claim there is fraud and ask the recipient to read out a one-time password (OTP). Krombholz et al. [1] identify authority and urgency as important triggers in social engineering: the attacker tries to make the victim react under pressure rather than verify the claim. Some vishing attempts use automated Interactive Voice Response (IVR) systems to request PINs or account information. Once credentials or authentication codes are surrendered, criminals may immediately attempt to enter the victim's accounts.`
      },
      {
        heading: "Impact and Consequences",
        text: `The consequences can include compromised accounts, unauthorized financial transactions, and access to corporate systems or sensitive data. A stolen workplace password could allow an attacker to move into internal applications, while banking information might enable fraud. Unlike many email attacks, a telephone conversation may leave no suspicious attachment for automated email filters to block. Victims sometimes discover the incident only after account changes or unusual transactions occur. The emotional impact can also be significant: shame or embarrassment may delay reporting and reduce the organization's chance to respond quickly.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `The central defense is to <strong>never share passwords or one-time authentication codes with an unsolicited caller.</strong> Legitimate support personnel and banks should not request these secrets over a call. If a conversation seems suspicious or pushes you to bypass normal procedures, end it.When a call might concern a genuine issue, use an independently verified callback number. For example, the number in the official corporate directory or on the back of your bank card. Do not depend on caller ID or the phone number supplied by the caller. Report the event promptly to IT, Security, or the relevant financial institution. Tóth et al. [11] emphasize that training must continue as attackers make their spoken scripts increasingly persuasive.`
      }
    ],
    questions: [
      question("An unexpected caller asks for your one-time password. What should you do?", ["Read it aloud", "Refuse and independently verify the caller", "Send a screenshot instead"], 1),
      question("Why does a familiar caller ID not prove a call is legitimate?", ["Caller IDs can be spoofed", "Phone calls never reach companies", "Every official caller uses a private number"], 0),
      question("Where should you find a number for a verification callback?", ["In the suspicious caller's instructions", "In an official directory or other trusted record", "In a random search advertisement"], 1)
    ]
  },
  {
    id: "tailgating",
    title: "Tailgating",
    sections: [
      {
        heading: "Overview and Definition",
        text: `Tailgating, sometimes called piggybacking, is a physical security breach in which an unauthorized person follows someone with valid access into a protected location. This bypasses controls such as access cards, PIN pads, visitor registration, and sometimes biometric entry systems. The attack exploits politeness and the human tendency to help someone who appears to need assistance. People routinely hold doors open as a courtesy, but in a secure workplace that habit can allow an intruder past the entrance checkpoint. Tailgating requires no sophisticated software. Often, all an attacker needs is a convincing explanation, confident behavior, and an opportunity.`
      },
      {
        heading: "Mechanism of the Attack",
        text: `An attacker may wait near a secure entrance dressed as a delivery worker, maintenance technician, or contractor. They might carry a box or several parcels so their hands appear too occupied to operate the door. When an authorized employee approaches, the attacker asks them to 'hold the door for a second' or claims to have forgotten an access badge. The employee may comply out of politeness or because they are distracted by their own work. An attacker can also follow closely behind someone during busy periods without asking. Once inside, a malicious visitor might reach unattended laptops, confidential papers, office printers, network sockets, or sensitive departments.`
      },
      {
        heading: "Impact and Consequences",
        text: `The effects of tailgating are sometimes underestimated. An intruder might steal company hardware, remove confidential documents, or install unauthorized equipment such as a hardware keylogger or small network device. Physical access to an unlocked computer could enable actions that would otherwise be blocked by external network defenses. Organizations may experience data breaches, operational disruption, recovery costs, and reputational harm because their physical controls were bypassed. Serious-game research [10] discusses why physical security is an important complement to digital-security training. Employees involved in the breach may also face internal investigations.`
      },
      {
        heading: "Detection and Defensive Strategies",
        text: `The fundamental prevention rule is that <strong>everyone must follow the approved access-control process</strong>. Do not let an unfamiliar person enter a secure area using your access, even if they look friendly or carry heavy packages. Politely direct visitors, couriers, and staff without badges to the main reception, visitor desk, or intercom so authorization can be checked. Someone claiming to have forgotten a badge should follow the organization's identity-verification and temporary-access procedure. Security awareness exercises sometimes test this behavior to help staff practise refusing politely. Hart et al. [8], in the Riskio serious-game framework, emphasize establishing a culture where employees are comfortable applying security rules rather than feeling rude for challenging an unknown person.`
      }
    ],
    questions: [
      question("What should you do when an unknown visitor asks you to hold a secure door?", ["Let them enter because they look busy", "Direct them to reception or the intercom", "Lend them your access badge"], 1),
      question("Which human behavior does tailgating commonly exploit?", ["Politeness and willingness to help", "Interest in stronger passwords", "A preference for large monitors"], 0),
      question("What rule helps prevent tailgating?", ["Everyone must follow the approved entry process", "One badge may admit the whole group", "Visitors need no identification during busy hours"], 0)
    ]
  }
];
