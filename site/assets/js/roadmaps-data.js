/* =========================================================
   ROADMAPS DATA: the one place to edit.
   Used by the "Roadmaps" menu on every page and by /guides/.

   ROADMAP_CATEGORIES: headings in the menu and on the landing page.
     An empty category is hidden automatically.

   ROADMAPS: one line per roadmap.
     path:     folder under site/ (no leading slash), e.g. "guides/my-roadmap/"
     status:   "live" links it, "soon" shows Coming soon.
     listed:   false keeps it off the menu and landing page.
     storeKey: localStorage prefix the playbook uses for progress
               (lets the landing page show "your progress").
   Full spec: docs/roadmap-requirements.md
   ========================================================= */
window.ROADMAP_CATEGORIES = [
  { id: "ai",     name: "AI & GenAI",          desc: "LLMs, RAG, agents and how to put them in production." },
  { id: "cloud",  name: "Cloud & DevOps",      desc: "AWS, Azure, containers, Kubernetes and delivery pipelines." },
  { id: "career", name: "Career & interviews", desc: "Role-focused plans for interviews and job changes." },
];

window.ROADMAPS = [
  {
    id: "ai-solutions-architect",
    name: "AI Solutions Architect",
    short: "AI Solutions Architect / Specialist",
    desc: "LLMs, RAG, fine-tuning, agents, AI architecture, security and cost, plus AWS, Azure, Docker, Kubernetes and CI/CD. Quizzes and a mock interview.",
    categories: ["ai", "career"],
    level: "Starter → Enterprise",
    topics: 20,
    hours: "80–100 h",
    path: "guides/ai-solutions-architect/",
    storeKey: "pb:ai-solutions-architect",
    status: "live",
    listed: true,
  },
  {
    id: "devops-cloud",
    name: "Cloud & DevOps for AI engineers",
    short: "Cloud & DevOps",
    desc: "Deeper track on AWS, Azure, Terraform, Kubernetes and GitOps.",
    categories: ["cloud"],
    level: "Starter → Advanced",
    path: "guides/devops-cloud/",
    status: "soon",
    listed: true,
  },
  {
    id: "ai-governance-audit",
    name: "90-Day AI Governance & AI Audit Playbook",
    short: "AI Governance & Audit (90 days)",
    desc: "Day-by-day plan from IT audit into AI governance, AI risk and AI audit: ISO 42001, NIST AI RMF, EU AI Act, RBI FREE-AI, DPDP. Quizzes, a mock interview and templates.",
    categories: ["ai", "career"],
    level: "Career switch",
    hours: "90 days",
    path: "guides/ai-governance-audit/",
    status: "live",
    listed: true,
  },
];
