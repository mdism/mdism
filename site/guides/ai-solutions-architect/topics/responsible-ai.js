PB.topic({
  id: "responsible-ai",
  title: "Responsible AI & governance",
  summary: "Fairness, transparency, accountability and the regulations and frameworks (EU AI Act, NIST AI RMF, ISO 42001, India's DPDP Act) that shape AI designs.",
  time: "4 h",
  why: `<p>Enterprises will not deploy AI they cannot govern. Architects are expected to build governance in: risk classification, human oversight, documentation, logging. Knowing the main frameworks lets you speak the language of risk and compliance teams.</p>`,
  explain: `<p><b>Responsible AI</b> means building AI that is fair, reliable, safe, private, transparent and accountable. <b>AI governance</b> is the set of policies, roles and processes that makes sure this happens across an organisation.</p>
<h4>Core principles (common across Microsoft, Google, AWS, OECD)</h4>
<ul><li><b>Fairness:</b> does it treat groups equally? Test outcomes across gender, region, language, etc.</li>
<li><b>Reliability and safety:</b> works as intended, fails safely.</li><li><b>Privacy and security:</b> protects personal data.</li>
<li><b>Transparency and explainability:</b> users know they are talking to AI; decisions can be explained; sources shown.</li>
<li><b>Accountability:</b> named owners, human oversight, audit trails.</li><li><b>Inclusiveness:</b> works for different languages, abilities and contexts.</li></ul>
<h4>Key frameworks and laws</h4>
<table><tr><th>Name</th><th>What it is</th><th>Architect takeaway</th></tr>
<tr><td>EU AI Act</td><td>Risk-based law: prohibited, high-risk, limited-risk (transparency), minimal. Obligations for general-purpose AI models.</td><td>Classify the use case; high-risk (credit, hiring, medical) needs risk management, data governance, logging, human oversight, documentation.</td></tr>
<tr><td>NIST AI RMF</td><td>Voluntary US framework: Govern, Map, Measure, Manage. Generative AI profile (AI 600-1).</td><td>A practical checklist structure for risk work.</td></tr>
<tr><td>ISO/IEC 42001</td><td>Certifiable AI management system standard (like ISO 27001 for AI).</td><td>Enterprises may require vendors to align.</td></tr>
<tr><td>India DPDP Act 2023</td><td>Digital Personal Data Protection: consent, purpose limitation, data principal rights.</td><td>Consent and purpose for personal data in prompts, RAG and logs.</td></tr>
<tr><td>Sector rules</td><td>e.g. RBI, SEBI guidance for banks; HIPAA; GDPR.</td><td>Check regulated-industry requirements early.</td></tr></table>
<h4>What governance looks like in practice</h4>
<p>Use-case intake form → risk classification → impact assessment → design review (security, privacy, legal) → evaluation including fairness and safety → approval → release with monitoring → periodic review. Supported by a <b>model/AI inventory</b>, <b>model cards</b> or system cards, and logging.</p>`,
  analogy: `<p>Governance is the <b>building code</b> for AI. You can build a garden shed with little paperwork (minimal risk), but a hospital (high risk) needs approved plans, inspections, fire exits (human override), and records of who signed off. The architect designs so inspections pass the first time.</p>`,
  concepts: [
    { term: "Responsible AI", def: "Practices to make AI fair, safe, private, transparent and accountable." },
    { term: "AI governance", def: "Policies, roles and processes to manage AI risk and compliance across an organisation." },
    { term: "EU AI Act", def: "EU regulation classifying AI by risk with obligations increasing by risk level." },
    { term: "High-risk AI system", def: "Under the EU AI Act, AI in areas like credit, employment, education, critical infrastructure; heavy obligations." },
    { term: "NIST AI RMF", def: "US AI Risk Management Framework with four functions: Govern, Map, Measure, Manage." },
    { term: "ISO/IEC 42001", def: "International standard for an AI management system; certifiable." },
    { term: "DPDP Act", def: "India's Digital Personal Data Protection Act, 2023." },
    { term: "Model card", def: "Document describing a model's purpose, data, performance, limits and intended use." },
    { term: "Human oversight", def: "Ability for people to monitor, intervene and override AI decisions." },
    { term: "Explainability", def: "Ability to give understandable reasons for an AI output or decision." },
    { term: "Bias testing", def: "Measuring whether outcomes differ unfairly across groups." },
    { term: "AI impact assessment", def: "Structured review of a use case's risks to people and the organisation before deployment." },
  ],
  diagram: { type: "pipeline", title: "AI governance lifecycle", steps: [{ t: "Intake", s: "use case, owner" }, { t: "Classify risk", s: "minimal → high" }, { t: "Impact assessment", s: "privacy, fairness, safety" }, { t: "Design review", s: "security, legal, arch" }, { t: "Evaluate", s: "quality, bias, red team" }, { t: "Approve + release", s: "documentation", tone: "o" }, { t: "Monitor + review", s: "drift, incidents" }] },
  examples: [
    { title: "Classifying three use cases", body: `<table><tr><th>Use case</th><th>Likely risk level</th><th>Controls</th></tr>
<tr><td>Internal IT knowledge assistant</td><td>Low / limited</td><td>Disclose AI, citations, feedback, logging</td></tr>
<tr><td>Customer chatbot for a bank</td><td>Limited (transparency) + sector rules</td><td>AI disclosure, escalation to human, no advice beyond scope, complaint handling</td></tr>
<tr><td>AI scoring of loan applications or CVs</td><td>High</td><td>Risk management system, data governance, bias testing, human review of decisions, logs, technical documentation, explanations to applicants</td></tr></table>` },
    { title: "Minimal model/system card", lang: "markdown", code: `# System card: Policy Assistant v1.3
Purpose: answer employee questions from HR and IT policies, with citations.
Not for: legal advice, individual HR decisions.
Model: <provider/model, version>, temperature 0; RAG over 4,200 policy docs.
Data: internal policies only; no customer PII indexed.
Evaluation: 220-question golden set; faithfulness 4.5/5; not-found precision 93%.
Known limits: weak on scanned documents before 2015; English only.
Human oversight: thumbs-down routes to HR content owners weekly.
Owner: HR Digital; reviewed quarterly.` },
  ],
  starter: `<ul><li>Know the six principles.</li><li>Know the EU AI Act risk tiers and NIST AI RMF functions.</li><li>Always disclose AI to users and show sources.</li><li>Add a human escalation path.</li></ul>`,
  enterprise: `<ul><li>AI governance board and RACI; use-case inventory.</li><li>Risk-tiered controls built into the platform (logging, HITL, evals) so teams get compliance by default.</li><li>Fairness and safety evals in CI for higher-risk use cases.</li><li>Alignment with ISO 42001 and sector regulators; evidence packs for audits.</li><li>Vendor and model due diligence; contractual terms on data use.</li><li>Incident management and reporting process for AI harms.</li></ul>`,
  architecture: `<p>Governance should be <b>designed into the platform</b>, not added by forms: automatic trace logging, prompt and model version capture, evaluation reports stored with each release, approval gates in CI/CD, and configurable HITL. This makes compliance cheaper and faster than each team doing it by hand.</p>`,
  pitfalls: ["Treating governance as paperwork after build.", "No owner for an AI system.", "Using AI for high-risk decisions without human review.", "Not telling users they are talking to AI.", "Testing quality but never fairness across user groups or languages.", "Assuming the model provider's responsible AI covers your use case."],
  handsOn: ["Classify five AI use cases from your company by EU AI Act tier.", "Write a system card for your RAG project.", "Map your project's controls to NIST AI RMF Govern/Map/Measure/Manage."],
  cheatsheet: [["Principles", "fairness, reliability, privacy, transparency, accountability, inclusiveness"], ["EU AI Act", "prohibited · high · limited · minimal"], ["NIST AI RMF", "Govern · Map · Measure · Manage"], ["ISO 42001", "certifiable AI management system"], ["India", "DPDP Act 2023 + RBI/SEBI sector guidance"], ["Docs", "model/system cards, impact assessment"], ["Must-haves", "AI disclosure, human escalation, audit logs"], ["Platform", "governance by default, not by form"]],
  quiz: [
    { q: "Under the EU AI Act, an AI that screens job applicants is most likely...", options: ["Minimal risk", "Limited risk", "High risk", "Not covered"], answer: 2, why: "Employment is a listed high-risk area." },
    { q: "The four functions of NIST AI RMF are...", options: ["Plan, Build, Test, Run", "Govern, Map, Measure, Manage", "Identify, Protect, Detect, Respond", "Assess, Design, Deploy, Retire"], answer: 1, why: "Govern, Map, Measure, Manage." },
    { q: "ISO/IEC 42001 is...", options: ["A model benchmark", "A certifiable AI management system standard", "A privacy law", "An EU directive"], answer: 1, why: "Like ISO 27001 but for AI management." },
    { q: "A model card describes...", options: ["GPU specs", "Purpose, data, performance, limits and intended use", "Pricing", "API keys"], answer: 1, why: "Transparency documentation." },
    { q: "Best way to make governance scale across many teams?", options: ["More approval meetings", "Build controls into the shared platform by default", "Ban AI", "Leave it to each team"], answer: 1, why: "Compliance by default is cheaper and consistent." },
  ],
  interview: [
    { q: "How do you build responsible AI into a solution design?", level: "mid",
      answer: `<p>Start with a risk classification and impact assessment of the use case. Then design controls proportionate to risk: AI disclosure and citations for transparency; human review for consequential decisions; permission-filtered data and PII protection; evaluations that include fairness across user groups and safety tests; logging and versioning for accountability; named owners and a feedback and incident process. Document it in a system card and review periodically.</p>`,
      points: ["Risk classification first", "Proportionate controls", "Transparency", "Human oversight", "Fairness + safety evals", "Accountability: owners, logs, docs"],
      expect: "Practical controls mapped to principles, scaled by risk." },
    { q: "What does the EU AI Act mean for a company deploying a GenAI chatbot?", level: "senior",
      answer: `<p>A customer chatbot is usually a limited-risk system: users must be told they are interacting with AI and AI-generated content may need labelling. If the chatbot makes or materially influences decisions in a high-risk area (credit, insurance pricing, employment), high-risk obligations apply: risk management, data governance, logging, human oversight, accuracy and robustness, technical documentation and conformity assessment. The provider of the underlying general-purpose model has its own obligations, but the deployer is still responsible for its use case. Obligations phase in over time, so check current dates and get legal advice.</p>`,
      points: ["Risk tiers", "Transparency obligations", "High-risk triggers", "Provider vs deployer duties", "Phased timeline, legal review"],
      expect: "Accurate high-level understanding without overclaiming legal expertise." },
    { q: "How would you test an AI system for bias?", level: "mid",
      answer: `<p>Define the groups and harms relevant to the use case (e.g. language, region, gender). Build test sets with matched inputs that differ only in the sensitive attribute and compare outputs and outcomes (approval rates, tone, refusal rates, accuracy). Use statistical fairness metrics where decisions are made, review samples with diverse reviewers, and monitor in production. Fix via data, prompts, rules or human review, and document residual risk.</p>`,
      points: ["Define groups and harms", "Counterfactual test sets", "Outcome and accuracy parity", "Human review", "Production monitoring", "Document residual risk"],
      expect: "A concrete method, not just 'we check for bias'." },
  ],
  refs: [
    { title: "EU AI Act: official text and explorer", url: "https://artificialintelligenceact.eu/", type: "guide" },
    { title: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework", type: "guide" },
    { title: "ISO/IEC 42001 overview", url: "https://www.iso.org/standard/81230.html", type: "standard" },
    { title: "Microsoft Responsible AI Standard", url: "https://www.microsoft.com/en-us/ai/responsible-ai", type: "guide" },
    { title: "OECD AI Principles", url: "https://oecd.ai/en/ai-principles", type: "guide" },
    { title: "India: Digital Personal Data Protection Act, 2023 (MeitY)", url: "https://www.meity.gov.in/data-protection-framework", type: "law" },
    { title: "Model Cards for Model Reporting (Mitchell et al.)", url: "https://arxiv.org/abs/1810.03993", type: "paper" },
  ],
});
