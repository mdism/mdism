PB.topic({
  id: "behavioural-case",
  title: "Behavioural interviews & case studies",
  summary: "How to tell your experience as STAR stories, run a 45-minute case study, and the questions architects are always asked.",
  time: "6 h",
  why: `<p>Technical skill gets you shortlisted; stories, judgement and communication get you hired. For architect and specialist roles, half the loop is often behavioural and case-based: stakeholder conflict, failed projects, leading teams, and a live design case.</p>`,
  explain: `<h4>STAR (+ learning)</h4>
<ul><li><b>Situation:</b> the context in one or two sentences.</li><li><b>Task:</b> your responsibility or the goal.</li>
<li><b>Action:</b> what <i>you</i> did, step by step (most of the time goes here; say "I", not "we").</li>
<li><b>Result:</b> measurable outcome (hours saved, accuracy, cost, adoption).</li><li><b>Learning:</b> what you would do differently.</li></ul>
<p>Keep each story to about two minutes. Prepare 6–8 stories that can flex across many questions.</p>
<h4>Story bank to prepare</h4>
<ol><li>A system you designed end to end (e.g. the vulnerability triage agent).</li><li>A production RAG you shipped and how you improved accuracy.</li>
<li>A disagreement with a stakeholder or senior engineer.</li><li>A project that failed or a mistake you made.</li>
<li>Leading or mentoring a team (4–6 or 8–10 engineers).</li><li>Simplifying something: saying no to over-engineering.</li>
<li>A tight deadline or changing requirements.</li><li>Explaining a complex topic to a non-technical audience.</li></ol>
<h4>Case study format</h4>
<p>Usually 45–60 minutes: a business scenario ("a hospital wants to reduce discharge summary time") and you lead. Use the system-design method, but start more from business: goals, users, process, data, risk, success metrics. Then options, recommendation, architecture, rollout plan, risks, and cost. Think aloud, check in with the interviewer, and summarise at the end.</p>
<h4>Questions to ask the interviewer</h4>
<ul><li>What does success look like in this role after 6 and 12 months?</li><li>How are AI projects chosen and governed here?</li><li>What is the split between presales, design and delivery?</li><li>Which clouds and platforms do your customers use most?</li><li>What is the hardest problem the team is facing right now?</li></ul>`,
  analogy: `<p>A behavioural interview is like a <b>cricket highlights reel</b>: nobody wants the whole five-day match, they want the key overs, what you did, and the scoreboard at the end. STAR is the commentary format that makes the highlights easy to follow.</p>`,
  concepts: [
    { term: "STAR", def: "Situation, Task, Action, Result: a structure for answering behavioural questions." },
    { term: "Story bank", def: "A prepared set of 6–8 experiences you can adapt to many questions." },
    { term: "Case study interview", def: "A live business scenario where you lead discovery, design and recommendation." },
    { term: "Think aloud", def: "Narrating your reasoning so the interviewer can follow and help." },
    { term: "Leadership principles", def: "Company values some employers interview against explicitly (e.g. Amazon)." },
    { term: "Elevator pitch", def: "A 30–60 second summary of who you are and what you bring." },
  ],
  diagram: { type: "pipeline", title: "45-minute case study plan", steps: [{ t: "Clarify (8 min)", s: "goal, users, process, data, risk" }, { t: "Options (7 min)", s: "2–3 approaches + trade-offs" }, { t: "Recommend (5 min)", s: "and why" }, { t: "Architecture (12 min)", s: "diagram, NFRs, security" }, { t: "Plan (8 min)", s: "PoC → pilot → scale, metrics", tone: "o" }, { t: "Summarise (5 min)", s: "risks, next steps" }] },
  examples: [
    { title: "Your elevator pitch (adapt it)", body: `<p>"I'm an AI solutions specialist with 12 years across embedded systems, RPA and Python backends. Today I design and lead delivery of agentic AI and RAG systems in production: for example a vulnerability triage platform that cut daily triage from about two hours to about a minute using LLM extraction, LLM-as-judge and human review. I enjoy turning a messy business process into a measurable AI solution with the right guardrails, and I'm looking to do that at a larger scale as an AI solutions architect."</p>` },
    { title: "STAR example: the triage agent", body: `<p><b>S:</b> Analysts spent ~2 hours a day reading security advisories from email, GitHub and RSS to see which affected our customers. <b>T:</b> I was asked to automate it without missing critical advisories. <b>A:</b> I mapped the process with analysts, designed a pipeline (ingest → LLM extraction to a JSON schema → LLM-as-judge verification → human review for low confidence → asset matching → routing), built an evaluation set from past advisories, added tracing, and rolled out in shadow mode for two weeks before switching. <b>R:</b> Daily triage went from ~2 hours to ~1 minute of review, ~500 analyst hours a year saved, with no missed critical advisories in the shadow period. <b>L:</b> I would involve the asset-inventory owners earlier; data quality there was the real bottleneck.</p>` },
    { title: "STAR example: a disagreement", body: `<p><b>S:</b> A senior developer wanted a multi-agent framework for a document workflow. <b>T:</b> I had to decide the architecture. <b>A:</b> I proposed we test both on 50 real documents: a 3-step workflow vs the multi-agent design, measuring accuracy, latency and cost. <b>R:</b> The workflow matched accuracy at a third of the cost and was easier to debug; we shipped it and kept one agentic step where judgement was needed. The developer led that step. <b>L:</b> Using data instead of opinion kept the relationship strong.</p>` },
  ],
  starter: `<ul><li>Write 6 STAR stories with numbers.</li><li>Practise your elevator pitch out loud until it is natural.</li><li>Do one mock case study with a friend or with an AI as interviewer.</li></ul>`,
  enterprise: `<ul><li>For senior roles, prepare stories on influencing without authority, setting standards across teams, building a platform, and handling executives.</li><li>Research the company's customers, cloud partner status and published AI work.</li><li>Prepare a 30/60/90-day plan for the role.</li></ul>`,
  architecture: `<p>In case studies, interviewers score structure, business judgement, technical depth, trade-offs and communication, roughly equally. A simple, well-justified design with a credible rollout beats a complex one you cannot explain.</p>`,
  pitfalls: ["Saying 'we' throughout so your role is unclear.", "Stories without results or numbers.", "Rambling past 3 minutes.", "Blaming others in failure stories.", "Jumping into a case study solution without clarifying questions.", "No questions for the interviewer."],
  handsOn: ["Record yourself telling 3 STAR stories; cut each to 2 minutes.", "Run this playbook's mock interview with all topics, twice.", "Do a timed 45-minute case: 'A pharma company wants to speed up regulatory document review.'"],
  cheatsheet: [["STAR", "Situation · Task · Action (most time) · Result · Learning"], ["Length", "~2 minutes per story"], ["Say", "'I' for your actions; numbers for results"], ["Stories", "design, RAG, conflict, failure, leadership, simplify, deadline, explain"], ["Case", "clarify → options → recommend → architecture → plan → summary"], ["End", "ask 2–3 thoughtful questions"]],
  quiz: [
    { q: "In STAR, where should most of your time go?", options: ["Situation", "Task", "Action", "Result"], answer: 2, why: "Interviewers assess what you did." },
    { q: "What makes a result convincing?", options: ["Adjectives", "Numbers and outcomes", "Team size", "Tools used"], answer: 1, why: "Measured impact." },
    { q: "First thing in a case study?", options: ["Draw architecture", "Clarifying questions about goals, users and constraints", "State the cost", "Name a vendor"], answer: 1, why: "Same as real discovery." },
    { q: "In a failure story, you should...", options: ["Blame the client", "Own your part and say what you learned", "Avoid failures", "Say it was nobody's fault"], answer: 1, why: "Ownership and learning are what they assess." },
  ],
  interview: [
    { q: "Tell me about yourself.", level: "starter",
      answer: `<p>Use a 60–90 second pitch: present (current role and focus), past (the path and the strongest proof point with a number), future (why this role). Tailor the proof point to the job description. End with a hook that invites a follow-up, e.g. a project they will want to ask about.</p>`,
      points: ["Present → past → future", "One strong quantified example", "Tailored to the role", "Under 90 seconds"],
      expect: "Clear, confident, relevant summary; sets the agenda for the interview." },
    { q: "Tell me about a time you designed a solution that didn't work as planned.", level: "mid",
      answer: `<p>Pick a real example where you owned part of the problem. Situation and what you expected; what went wrong and how you found out (ideally via metrics); what you did to fix it; the result; and the lesson that changed how you work (e.g. building evaluation sets before building, involving data owners earlier, shadow-mode rollouts).</p>`,
      points: ["Real ownership", "How you detected it", "Corrective action", "Result", "Concrete lesson applied since"],
      expect: "Self-awareness, accountability and learning, not perfection." },
    { q: "How do you handle a stakeholder who insists on a technically poor solution?", level: "mid",
      answer: `<p>Understand their underlying goal first; often the request is a proxy. Lay out options with trade-offs in their terms (cost, risk, time). Where possible, test quickly with data (a small spike or comparison). Recommend clearly and document the decision in an ADR. If they still choose differently and it is not unsafe, support it and record the risks; if it is unsafe or non-compliant, escalate through the right governance.</p>`,
      points: ["Seek the underlying goal", "Options in business terms", "Use data/spikes", "Clear recommendation", "Document (ADR)", "Disagree and commit, or escalate if unsafe"],
      expect: "Influence through evidence and respect, with integrity." },
    { q: "Case: a hospital wants to cut the time doctors spend writing discharge summaries. Walk me through your approach.", level: "senior",
      answer: `<p><b>Clarify:</b> current time per summary, volume, EHR system, data available (notes, labs, medications), languages, regulations (patient data, clinical safety), who signs off. <b>Options:</b> template automation; LLM drafting from EHR data with doctor review; ambient voice capture plus drafting. <b>Recommend:</b> LLM drafting with mandatory doctor review and citations to source notes, inside the EHR workflow. <b>Architecture:</b> EHR integration (FHIR APIs), de-identification where possible, model hosted in-region with private networking and no data retention, prompt templates per department, structured sections, guardrails for medication and dosage consistency checks in code, full audit trail. <b>Plan:</b> PoC on 100 historic cases scored by clinicians; pilot in one ward measuring time saved, edit distance and error rate; then scale. <b>Risks:</b> hallucinated clinical facts (citations, review, checks), adoption (clinician champions), privacy (DPDP/HIPAA-equivalent compliance).</p>`,
      points: ["Business and clinical context", "Options and recommendation", "Doctor always signs (HITL)", "EHR/FHIR integration", "Privacy, residency, audit", "Deterministic safety checks", "Measured pilot", "Risks with mitigations"],
      expect: "Business-first structure, safety awareness in a high-risk domain, and a credible phased plan." },
    { q: "Why do you want to be an AI solutions architect?", level: "starter",
      answer: `<p>Connect your story to the role: you have built and shipped AI systems end to end and found that the hardest and most valuable part is the design decisions, trade-offs and stakeholder alignment, not only the code. Mention the breadth you bring (embedded, RPA, backends, AI) as a strength for integrating AI into real processes, and what excites you about this company's customers or platform.</p>`,
      points: ["Motivation tied to experience", "Value of breadth", "Interest in their context", "Forward-looking"],
      expect: "Authentic motivation and fit with the role's scope." },
  ],
  refs: [
    { title: "Amazon: STAR method and leadership principles", url: "https://www.amazon.jobs/en/landing_pages/in-person-interview", type: "guide" },
    { title: "Tech Interview Handbook: behavioural interviews", url: "https://www.techinterviewhandbook.org/behavioral-interview/", type: "guide" },
    { title: "Microsoft: interview tips", url: "https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips", type: "guide" },
    { title: "Staff Engineer (Will Larson): stories of senior technical roles", url: "https://staffeng.com/", type: "book" },
  ],
});
