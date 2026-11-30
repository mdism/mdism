PB.topic({
  id: "solutioning",
  title: "Discovery, solutioning & presales",
  summary: "The architect's craft before and around the build: discovery workshops, requirements, estimates, proposals, PoCs and stakeholder communication.",
  time: "5 h",
  why: `<p>Solutions architects and specialists are hired to <b>turn ambiguity into a credible plan</b>. Interviews include role plays: "the customer says X, what do you do?". Strong answers show structured discovery, honest scoping and clear communication, not just technology.</p>`,
  explain: `<h4>Discovery</h4>
<p>Before proposing anything, understand: the <b>business goal</b> and how success is measured; the <b>current process</b> (who does what, how long, pain points); <b>users</b>; <b>data</b> (where, format, quality, access, sensitivity); <b>systems</b> to integrate; <b>constraints</b> (budget, timeline, regulation, cloud standard, skills); and <b>risks</b>. Use workshops, process walk-throughs and sample data, not only meetings.</p>
<h4>Requirements</h4>
<ul><li><b>Functional:</b> what it must do (answer policy questions with citations; create tickets).</li>
<li><b>Non-functional:</b> how well (accuracy, latency, availability, security, residency, cost per transaction).</li>
<li><b>Acceptance criteria:</b> how you will know it is done (e.g. ≥85% correct on the 200-question set, p95 &lt; 5 s).</li>
<li><b>Out of scope</b>: write it down; it prevents scope creep.</li></ul>
<h4>From idea to production</h4>
<ol><li><b>Use-case assessment:</b> value × feasibility × risk.</li><li><b>PoC</b> (proof of concept): can it work technically? Days to weeks, real sample data, eval set.</li>
<li><b>Pilot / MVP:</b> real users, limited scope, production-like security, measure business value.</li><li><b>Production rollout:</b> hardening, scaling, support model, training, change management.</li></ol>
<h4>Estimation and proposals</h4>
<p>Break the work into workstreams (data/ingestion, AI/orchestration, integration, UI, security, testing/evals, DevOps, change management), estimate each with ranges, add contingency for unknowns (data quality is the usual surprise), and state assumptions. A proposal usually includes: problem and objectives, proposed solution and architecture, scope and out-of-scope, plan and milestones, team, costs (build and run), risks and mitigations, success criteria.</p>
<h4>Stakeholders</h4>
<p>Executives care about outcomes, risk and cost; IT and security about integration and controls; end users about ease and trust; procurement about terms. Tailor the message. Handle objections with evidence (pilots, references, metrics). Say "I don't know, I'll find out" rather than guessing.</p>
<h4>Documents architects own</h4>
<p>Solution overview, HLD/LLD, ADRs, NFR list, RAID log (risks, assumptions, issues, dependencies), RACI, runbooks and handover notes.</p>`,
  analogy: `<p>A solutions architect is like a <b>good doctor</b>: they do not prescribe surgery the moment you walk in. They ask questions, run tests (discovery and PoC), explain the diagnosis in plain words, offer treatment options with risks and costs, agree what success looks like, and follow up. A salesperson sells a product; an architect diagnoses a problem.</p>`,
  concepts: [
    { term: "Discovery", def: "Structured investigation of the business problem, process, data, systems and constraints." },
    { term: "Functional requirement", def: "What the system must do." },
    { term: "Acceptance criteria", def: "Measurable conditions that define when a deliverable is accepted." },
    { term: "PoC", def: "Proof of concept: small, fast test of technical feasibility." },
    { term: "Pilot / MVP", def: "Limited real-world release to prove value with real users." },
    { term: "RAID log", def: "Risks, assumptions, issues and dependencies tracker." },
    { term: "RACI", def: "Who is Responsible, Accountable, Consulted, Informed for each activity." },
    { term: "Scope creep", def: "Uncontrolled growth of requirements during a project." },
    { term: "SOW", def: "Statement of work: contractual description of scope, deliverables, timeline and price." },
    { term: "ROI", def: "Return on investment: value gained relative to cost." },
    { term: "Change management", def: "Helping people adopt the new way of working: training, communication, support." },
    { term: "Value hypothesis", def: "A testable statement of the benefit expected, e.g. 'cut handling time by 30%'." },
  ],
  diagram: { type: "pipeline", title: "From conversation to production", steps: [{ t: "Discover", s: "goals, process, data, constraints" }, { t: "Assess", s: "value × feasibility × risk" }, { t: "Propose", s: "architecture, plan, cost" }, { t: "PoC", s: "feasibility on real data" }, { t: "Pilot", s: "real users, value metrics", tone: "o" }, { t: "Scale", s: "harden, support, adopt" }] },
  examples: [
    { title: "Discovery question bank", body: `<ul><li>What decision or task are we improving? Who does it today and how long does it take?</li><li>What does success look like in 6 months, in numbers?</li><li>Where does the data live? Who owns it? How clean is it? Any personal data?</li><li>Which systems must this connect to? Who controls them?</li><li>What happens today when it goes wrong? What is the cost of a wrong AI answer?</li><li>What are the constraints: cloud standard, budget, deadline, regulators, security policies?</li><li>Who must approve this (security, legal, works council)?</li><li>Who will own it after go-live?</li></ul>` },
    { title: "ROI sketch", body: `<p>300 claim handlers × 40 claims/day × 10 minutes saved = 2,000 hours/day. At ₹600/hour fully loaded ≈ ₹12 lakh/day of capacity (≈ ₹26 crore/year over 220 days). Against build cost and run cost of the solution, plus adoption assumptions (say 60% realised in year one). Present ranges and be explicit about assumptions; finance teams will test them.</p>` },
    { title: "One-page solution summary (template)", lang: "markdown", code: `Problem: Claims handlers spend ~20 min per claim reading attachments.
Goal: -40% handling time, no drop in accuracy, in 6 months.
Solution: Document AI extraction + LLM summary with citations inside the claims app; handler confirms.
Architecture: <diagram>  Key decisions: ADR-1 hosting, ADR-2 OCR, ADR-3 HITL.
Scope: motor claims, English + Hindi. Out of scope: fraud scoring.
Plan: PoC 3 wks -> Pilot 8 wks (40 users) -> Rollout.
Cost: build ₹X-Y; run ≈ ₹Z per claim.  Risks: scan quality, adoption, data access.
Success criteria: extraction F1 >= 0.92, handler satisfaction >= 4/5.` },
  ],
  starter: `<ul><li>Practise a 30-minute discovery conversation with a friend.</li><li>Write functional, non-functional and acceptance criteria for one use case.</li><li>Draft a one-page solution summary.</li></ul>`,
  enterprise: `<ul><li>Standard discovery playbooks and use-case scoring across the portfolio.</li><li>Formal design authority / architecture review boards.</li><li>Commercials: SOWs, pricing models (T&amp;M, fixed price, outcome-based), cloud partner funding programmes.</li><li>Multi-stakeholder governance: steering committee, RAID log, change control.</li><li>Value tracking after go-live, reported to sponsors.</li></ul>`,
  architecture: `<p>The best architecture often loses to the one stakeholders understand and trust. Make trade-offs explicit, propose options (good/better/best) with cost and risk, and recommend one with reasons. Phase delivery to show value early. Design for the organisation that will run it, not the one you wish existed.</p>`,
  pitfalls: ["Proposing technology before understanding the problem.", "No measurable success criteria.", "Underestimating data access and quality work.", "PoCs on fake data that do not survive real data.", "Promising accuracy numbers you have not measured.", "Ignoring change management; users do not adopt the tool."],
  handsOn: ["Run a mock discovery for 'automate invoice processing' and write the summary.", "Produce good/better/best options with costs for one use case.", "Write acceptance criteria and a RAID log for your RAG project."],
  cheatsheet: [["Discovery", "goal, process, users, data, systems, constraints, risks"], ["Requirements", "functional + NFRs + acceptance + out of scope"], ["Path", "PoC → pilot → scale"], ["Estimate", "workstreams, ranges, assumptions, contingency"], ["Proposal", "problem, solution, scope, plan, cost, risks, success"], ["Docs", "HLD/LLD, ADRs, RAID, RACI"], ["Options", "good / better / best + recommendation"], ["Honesty", "'I'll find out' beats guessing"]],
  quiz: [
    { q: "First step when a customer asks for 'an AI chatbot'?", options: ["Pick a model", "Discovery: understand the goal, users, data and success metrics", "Send a price", "Build a demo"], answer: 1, why: "Understand the problem before solutioning." },
    { q: "'p95 latency under 5 seconds' is a...", options: ["Functional requirement", "Non-functional requirement", "Risk", "Assumption"], answer: 1, why: "It describes how well, not what." },
    { q: "A PoC is mainly for...", options: ["Proving business ROI at scale", "Testing technical feasibility quickly on real data", "Training users", "Signing the contract"], answer: 1, why: "Pilots prove value; PoCs prove feasibility." },
    { q: "What usually causes the biggest estimation surprise in AI projects?", options: ["UI colours", "Data access and quality", "Model API syntax", "Logo design"], answer: 1, why: "Data is almost always harder than expected." },
    { q: "RAID stands for...", options: ["Requirements, Architecture, Integration, Delivery", "Risks, Assumptions, Issues, Dependencies", "Review, Approve, Implement, Deploy", "None"], answer: 1, why: "A standard project control log." },
  ],
  interview: [
    { q: "A customer says: 'We want GenAI, but we don't know where to start.' What do you do?", level: "mid",
      answer: `<p>Propose a short discovery: interview stakeholders across a few departments, map processes with high manual effort or knowledge lookup, and collect candidate use cases. Score them on value, feasibility (data ready, integration) and risk. Pick one or two with clear metrics and available data for a time-boxed PoC on real data, with an evaluation set. In parallel, set up foundations they will need anyway: approved model access, security guidelines, a simple governance process. Present a roadmap: quick win, then platform, then scale.</p>`,
      points: ["Structured discovery", "Use-case scoring", "Pick measurable quick wins", "PoC on real data with evals", "Foundations in parallel", "Roadmap"],
      expect: "Consultative, structured approach that de-risks the customer's first step." },
    { q: "The customer wants 100% accuracy from the AI. How do you handle it?", level: "mid",
      answer: `<p>Acknowledge the concern, then reframe: compare with today's human accuracy and the cost of errors. Agree a measurable target on a representative test set, and design for the remaining errors: citations so users can verify, confidence thresholds, human review for high-impact cases, and monitoring. Show results from a pilot rather than promising numbers. If the process truly cannot tolerate any error and cannot have review, AI may be the wrong tool for that step, and I would say so.</p>`,
      points: ["Empathise, then reframe", "Baseline human accuracy", "Measurable target on test set", "Design for errors: citations, HITL, thresholds", "Prove with pilot", "Honest when AI is not suitable"],
      expect: "Expectation management with integrity. A classic specialist/presales question." },
    { q: "Tell me how you estimate an AI project.", level: "senior",
      answer: `<p>Break it into workstreams: discovery, data access and ingestion, AI/orchestration, integration, UI, security and compliance, evaluation, DevOps/IaC, testing, change management, hypercare. Estimate each with best/likely/worst ranges based on comparable projects, and add explicit contingency for the biggest unknowns (data quality, access approvals, accuracy iterations). List assumptions and dependencies. Estimate run costs separately (tokens, infrastructure, support). Re-estimate after the PoC when real data is understood. Use phased commercials to share risk.</p>`,
      points: ["Workstream breakdown", "Ranges from comparables", "Contingency for unknowns", "Assumptions/dependencies", "Build vs run cost", "Re-estimate after PoC", "Phased commercials"],
      expect: "Realistic, transparent estimating that protects both sides." },
    { q: "How do you explain a technical architecture to a non-technical executive?", level: "starter",
      answer: `<p>Start with the business outcome, then show a simple picture with 4–6 boxes in business terms (where data comes from, what the AI does, where people check, where it shows up). Explain only the decisions that affect them: cost, risk, timeline, and what we need from them. Use an analogy, avoid acronyms, and end with a clear ask or recommendation.</p>`,
      points: ["Outcome first", "Simple picture", "Decisions that matter to them", "Analogy, no jargon", "Clear ask"],
      expect: "Communication skill and audience awareness." },
  ],
  refs: [
    { title: "AWS: Generative AI use case explorer", url: "https://aws.amazon.com/ai/generative-ai/use-cases/", type: "guide" },
    { title: "Microsoft Cloud Adoption Framework: AI adoption", url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/", type: "guide" },
    { title: "Google: AI adoption framework", url: "https://cloud.google.com/resources/cloud-ai-adoption-framework-whitepaper", type: "guide" },
    { title: "Fundamentals of Software Architecture (Richards & Ford)", url: "https://www.oreilly.com/library/view/fundamentals-of-software/9781492043447/", type: "book" },
    { title: "The Software Architect Elevator (Gregor Hohpe)", url: "https://architectelevator.com/book/", type: "book" },
  ],
});
