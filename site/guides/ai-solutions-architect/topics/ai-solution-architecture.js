PB.topic({
  id: "ai-solution-architecture",
  title: "AI solution architecture",
  summary: "The reference architecture, patterns and decisions that turn an AI idea into a reliable, secure, affordable system.",
  time: "6 h",
  why: `<p>This is the heart of the role. You will be asked to draw an end-to-end architecture, justify choices (model, hosting, retrieval, integration), and cover the non-functional requirements. Being structured here is what separates an architect from a developer who has used an LLM.</p>`,
  explain: `<p>An AI solution is mostly <b>normal software</b> with an AI core. The architect's job is to fit the AI into a system that is secure, observable, scalable and cost-controlled, and that integrates with the business's existing data and processes.</p>
<h4>The reference layers</h4>
<ol><li><b>Experience:</b> chat UI, Teams/Slack bot, embedded in an existing app, API, email, voice.</li>
<li><b>Orchestration:</b> the application logic: prompts, chains, agents, memory, business rules (LangChain, LangGraph, Semantic Kernel, custom code).</li>
<li><b>AI gateway:</b> one entry to all models: auth, rate limits, routing, fallback, caching, logging, cost tracking.</li>
<li><b>Models:</b> hosted APIs, cloud-managed (Bedrock, Azure OpenAI/Foundry, Vertex), or self-hosted open models (vLLM on GPUs).</li>
<li><b>Knowledge and data:</b> vector/search index, databases, document stores, feature stores, connectors to source systems.</li>
<li><b>Tools and integration:</b> APIs, MCP servers, queues, workflows (ServiceNow, SAP, CRM).</li>
<li><b>Cross-cutting:</b> identity (SSO, RBAC), security (network, secrets, guardrails), evaluation, observability, governance, cost management.</li></ol>
<h4>Key decisions every design must answer</h4>
<ul><li><b>Build vs buy:</b> Copilot/SaaS product, low-code platform, or custom build?</li>
<li><b>Which technique:</b> prompting, RAG, fine-tuning, agents, or classic ML (sometimes a regex or SQL is the right answer).</li>
<li><b>Model and hosting:</b> quality, cost, latency, data residency, private networking, vendor lock-in.</li>
<li><b>Sync vs async:</b> real-time chat (streaming) vs batch processing (queues, workers).</li>
<li><b>Human in the loop:</b> where people review, approve or correct.</li>
<li><b>Failure modes:</b> model down, rate-limited, wrong answer, malicious input: what happens?</li></ul>
<h4>Non-functional requirements (NFRs)</h4>
<p>Accuracy target, latency (p95, time to first token), throughput, availability, data residency, security and privacy, auditability, explainability, cost per transaction, scalability, maintainability. Write them down with numbers.</p>
<h4>Documenting the design</h4>
<p>Use <b>C4 diagrams</b> (context, containers, components), <b>architecture decision records (ADRs)</b> for each significant choice, and a short HLD/LLD. Map to frameworks like the <b>AWS Well-Architected Generative AI Lens</b> or <b>Azure Well-Architected for AI workloads</b>.</p>`,
  analogy: `<p>Designing an AI solution is like <b>designing a restaurant kitchen around a star chef</b>. The chef (model) matters, but the restaurant only works with a menu (use case), a pantry (data), suppliers (integrations), a pass where dishes are checked before they go out (guardrails and review), health and safety (security, compliance), a till (cost) and a manager watching how service is going (observability). A great chef in a badly designed kitchen still serves cold food.</p>`,
  concepts: [
    { term: "Reference architecture", def: "A reusable template of layers and components for a class of solutions." },
    { term: "AI gateway", def: "A proxy in front of model providers for auth, routing, fallback, caching, logging and cost control." },
    { term: "Orchestration layer", def: "Application logic that assembles prompts, calls models and tools, and applies business rules." },
    { term: "NFR", def: "Non-functional requirement: quality attributes such as latency, availability, security, cost." },
    { term: "ADR", def: "Architecture Decision Record: short document of a decision, its context, options and consequences." },
    { term: "C4 model", def: "Diagramming approach with four zoom levels: context, containers, components, code." },
    { term: "HLD / LLD", def: "High-level design (overall structure) and low-level design (detailed components and interfaces)." },
    { term: "Model routing", def: "Choosing which model handles a request based on task, complexity, cost or availability." },
    { term: "Fallback", def: "Switching to another model or region when the primary fails or is rate-limited." },
    { term: "Semantic cache", def: "Cache that returns a stored answer for questions similar in meaning to earlier ones." },
    { term: "Copilot pattern", def: "AI assists a human inside their tool; the human stays in control of decisions." },
    { term: "Well-Architected Framework", def: "Cloud vendor guidance across pillars: operations, security, reliability, performance, cost, sustainability." },
  ],
  diagrams: [
    { type: "layers", title: "Enterprise GenAI reference architecture", layers: [
      { t: "Experience", items: ["Web chat", "Teams / Slack", "In-app copilot", "API", "Email / voice"] },
      { t: "Orchestration", items: ["prompts", "RAG chains", "agents", "memory", "business rules"] },
      { t: "AI gateway", items: ["auth", "routing", "fallback", "caching", "rate limits", "cost"], tone: "o" },
      { t: "Models", items: ["Bedrock", "Azure OpenAI / Foundry", "Vertex", "self-hosted vLLM"] },
      { t: "Knowledge & tools", items: ["vector / search index", "databases", "MCP servers", "enterprise APIs"] },
      { t: "Cross-cutting", items: ["SSO / RBAC", "guardrails", "evals", "observability", "governance", "FinOps"] } ] },
    { type: "compare", title: "Build vs buy", cols: [
      { t: "Buy (SaaS / Copilot)", items: ["Fastest time to value", "Vendor handles ops", "Limited customisation", "Per-seat cost", "Data stays in vendor terms"] },
      { t: "Platform / low-code", items: ["Copilot Studio, Bedrock Agents, Vertex Agent Builder", "Faster than custom", "Moderate flexibility", "Platform lock-in"] },
      { t: "Custom build", tone: "o", items: ["Full control and IP", "Deep integration", "Needs team and ops", "Highest initial effort"] } ] },
  ],
  examples: [
    { title: "ADR example", lang: "markdown", code: `# ADR-007: Use Azure OpenAI via private endpoint for the policy assistant
Status: Accepted (2026-11-30)
Context: Customer data must stay in India regions; bank requires private networking and Entra ID auth.
Options: (1) Public OpenAI API (2) Azure OpenAI, private endpoint (3) Self-hosted Llama on AKS
Decision: Option 2.
Consequences: + residency, private link, enterprise SLA, Entra ID
              - regional quota limits -> request provisioned throughput; fallback to second India region
              - model availability lags public API by weeks` },
    { title: "Sync vs async decision", body: `<table><tr><th>Pattern</th><th>Use when</th><th>Building blocks</th></tr>
<tr><td>Synchronous + streaming</td><td>User is waiting (chat, copilots)</td><td>API → orchestrator → model, server-sent events</td></tr>
<tr><td>Asynchronous / batch</td><td>Documents, emails, nightly jobs, large volumes</td><td>Queue (SQS, Service Bus, Kafka) → workers → results store; batch APIs at lower price</td></tr>
<tr><td>Event-driven</td><td>React to business events (new ticket, new advisory)</td><td>Event bus → function/agent → downstream system</td></tr></table>` },
    { title: "Reading a requirement into an architecture", body: `<p><b>"Our 300 claims agents spend 20 minutes per claim reading attachments."</b> → async document pipeline (OCR + extraction to JSON), validation rules in code, LLM summary with citations, shown inside the existing claims app (copilot pattern), agent confirms or edits (HITL), edits logged as feedback, metrics: minutes per claim, extraction accuracy, cost per claim.</p>` },
  ],
  starter: `<ul><li>Draw the layers above for one use case you know.</li><li>List NFRs with numbers.</li><li>Write one ADR.</li><li>Know build vs buy options in your target cloud.</li></ul>`,
  enterprise: `<ul><li><b>Platform thinking:</b> a shared GenAI platform (gateway, approved models, vector service, eval and observability, guardrails) that many use-case teams build on.</li>
<li><b>Landing zone integration:</b> private networking, identity, logging, policy as code.</li>
<li><b>Multi-region and fallback</b> for availability and quota.</li>
<li><b>Governance:</b> use-case intake, risk classification, approval board, model inventory.</li>
<li><b>Reuse:</b> templates and reference implementations so new use cases ship in weeks.</li>
<li><b>Chargeback</b> of AI costs to business units.</li></ul>`,
  architecture: `<ul><li>Keep the <b>model swappable</b>: abstract it behind the gateway and an interface; models change every few months.</li>
<li><b>Put deterministic logic in code</b>, not prompts: calculations, permissions, policy thresholds.</li>
<li><b>Design for failure</b>: timeouts, retries with backoff, circuit breakers, fallbacks, graceful "I can't answer right now".</li>
<li><b>Data gravity</b>: put AI near the data and inside the customer's trust boundary when regulation demands.</li>
<li><b>Start narrow</b>: one valuable, measurable use case; expand on the platform.</li></ul>`,
  pitfalls: ["Starting with the model instead of the business problem and metrics.", "No NFRs, so 'good' is never defined.", "Hard-coding one provider's SDK everywhere.", "Putting permissions or maths in the prompt.", "Ignoring integration with existing systems and processes (where most effort really goes).", "Designing a platform before proving one use case."],
  handsOn: ["Draw a C4 container diagram for a document Q&A system.", "Write NFRs with numbers for it.", "Write two ADRs: hosting choice and retrieval store choice."],
  cheatsheet: [["Layers", "experience · orchestration · gateway · models · knowledge/tools · cross-cutting"], ["First questions", "problem, users, data, metrics, constraints"], ["Decisions", "build/buy, technique, model/hosting, sync/async, HITL"], ["NFRs", "accuracy, p95, availability, residency, cost/txn, audit"], ["Docs", "C4 + ADRs + HLD/LLD"], ["Resilience", "timeouts, retries, fallback, circuit breaker"], ["Rule", "deterministic logic in code, not prompts"], ["Frameworks", "AWS GenAI Lens, Azure WAF for AI"]],
  quiz: [
    { q: "Main purpose of an AI gateway?", options: ["Train models", "Central auth, routing, fallback, caching, logging and cost control for model calls", "Store vectors", "Render the UI"], answer: 1, why: "It is the single control point for all model traffic." },
    { q: "Where should a refund limit rule live?", options: ["In the system prompt", "In application code", "In the vector DB", "In the model weights"], answer: 1, why: "Deterministic rules belong in code where they are testable and enforced." },
    { q: "A nightly job summarises 100,000 emails. Best pattern?", options: ["Synchronous chat API", "Asynchronous queue + workers, possibly batch API", "Streaming", "Agent with web search"], answer: 1, why: "Batch/async is cheaper and more robust for bulk work." },
    { q: "An ADR records...", options: ["API keys", "A decision, its context, options and consequences", "Test results", "Meeting notes"], answer: 1, why: "ADRs capture why a choice was made." },
    { q: "Why keep models swappable?", options: ["To confuse vendors", "Models, prices and availability change quickly", "It is required by law", "To reduce prompt length"], answer: 1, why: "Avoid lock-in and benefit from better/cheaper models." },
    { q: "Which is a non-functional requirement?", options: ["Answer HR questions", "p95 latency under 4 seconds", "Show a chat window", "Support PDF upload"], answer: 1, why: "NFRs are quality attributes like performance." },
  ],
  interview: [
    { q: "Walk me through how you would architect a GenAI solution from scratch.", level: "senior",
      answer: `<p>1) <b>Understand</b> the business problem, users, current process, success metrics and constraints. 2) <b>Assess</b> data availability and quality, risk level, and whether AI is even needed. 3) <b>Choose the approach</b>: buy vs build; prompting, RAG, fine-tuning or agents. 4) <b>Design</b> the layers: experience, orchestration, gateway, model and hosting, knowledge and tools, plus security, evaluation, observability, cost. 5) Write <b>NFRs with numbers</b> and ADRs for key decisions. 6) <b>Prove</b> with a time-boxed pilot on real data with an eval set. 7) <b>Productionise</b>: CI/CD, monitoring, HITL, runbooks, training users. 8) <b>Iterate</b> with feedback and metrics.</p>`,
      points: ["Problem and metrics first", "Data and risk assessment", "Technique and build/buy choice", "Layered design + NFRs + ADRs", "Pilot with evals", "Production readiness", "Continuous improvement"],
      expect: "A repeatable method, not a tech list. They want to see business framing, risk awareness and evaluation.",
      redflags: ["Opening with 'I'd use LangChain and Pinecone'"] },
    { q: "How do you make a GenAI system highly available?", level: "mid",
      answer: `<p>Remove single points of failure: deploy the app across zones; use multiple model deployments or regions behind the gateway with health checks and automatic fallback; reserve capacity (provisioned throughput) for critical workloads; set timeouts, retries with exponential backoff and circuit breakers; cache common answers; degrade gracefully (fallback to search results or a human). Replicate the vector index and back it up. Test failover.</p>`,
      points: ["Multi-zone app", "Multi-region/multi-model fallback", "Provisioned capacity", "Timeouts, retries, circuit breakers", "Caching", "Graceful degradation", "Test failover"],
      expect: "Standard reliability engineering applied to model dependencies and quotas." },
    { q: "A customer wants AI for 'everything'. How do you prioritise use cases?", level: "mid",
      answer: `<p>Run a discovery workshop to list candidate use cases, then score each on <b>value</b> (time/cost saved, revenue, risk reduced), <b>feasibility</b> (data ready, integration effort, technical risk) and <b>risk</b> (regulatory, reputational, harm if wrong). Pick one or two high-value, high-feasibility, lower-risk cases for a pilot with clear metrics. Use their success to build the platform and roadmap for the rest.</p>`,
      points: ["Discovery workshop", "Value × feasibility × risk scoring", "Quick wins first", "Clear metrics", "Platform after proof"],
      expect: "Business judgement and a phased roadmap." },
    { q: "Draw the architecture for an internal copilot that answers from SharePoint and creates Jira tickets.", level: "senior",
      answer: `<p>Users in Teams → bot service (SSO via Entra ID) → orchestrator (agent with two tools) → AI gateway → model. Tool 1: <b>search_docs</b> over a hybrid index fed by a SharePoint connector with incremental sync and ACL metadata; results filtered by the user's groups. Tool 2: <b>create_jira_ticket</b> via an MCP server or API with the user's delegated OAuth token; the agent shows a draft and asks the user to confirm before creating. Cross-cutting: guardrails (PII, injection), tracing, evals for answer quality and tool accuracy, cost per user, audit log of created tickets.</p>`,
      points: ["SSO identity end to end", "Hybrid index with ACL trimming", "Delegated auth for actions", "Confirmation before write", "Gateway, guardrails, tracing", "Evals for both retrieval and tool use"],
      expect: "Identity propagation and safe actions are the key signals." },
  ],
  refs: [
    { title: "AWS Well-Architected: Generative AI Lens", url: "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html", type: "docs" },
    { title: "Azure Well-Architected: AI workloads", url: "https://learn.microsoft.com/en-us/azure/well-architected/ai/", type: "docs" },
    { title: "Azure Architecture Center: AI/ML", url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/", type: "docs" },
    { title: "Google Cloud: generative AI architecture guides", url: "https://cloud.google.com/architecture/ai-ml", type: "docs" },
    { title: "The C4 model", url: "https://c4model.com/", type: "guide" },
    { title: "ADR templates and guidance", url: "https://adr.github.io/", type: "guide" },
    { title: "Chip Huyen: Building a generative AI platform", url: "https://huyenchip.com/2024/07/25/genai-platform.html", type: "article" },
  ],
});
