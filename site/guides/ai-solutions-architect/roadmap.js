/* Roadmap: AI Solutions Architect / AI Solutions Specialist.
   Topic order = study order. Spec: docs/roadmap-requirements.md (section 7). */
PB.roadmap({
  id: "ai-solutions-architect",
  kicker: "Roadmap · AI & GenAI · Career",
  title: "AI Solutions Architect Playbook",
  hours: "80–100 h",
  intro: `<p>Everything you need to prepare for <b>AI Solutions Architect</b> and <b>AI Solutions Specialist</b> roles in one place: how LLMs work, RAG, fine-tuning, agents, evaluation, AI architecture, security, responsible AI and cost, plus the cloud and platform skills (AWS, Azure, Docker, Kubernetes, CI/CD) and the architect's own craft: discovery, solutioning and system design.</p>
<p>Each topic goes from <b>starter</b> to <b>enterprise</b> level, with a plain explanation, an analogy, a diagram, worked examples, a cheat sheet, a scored knowledge check and interview questions with model answers.</p>`,
  howTo: `<ol>
<li><b>Go in order.</b> Topics build on each other. Use the <a href="#/plan">study plan</a> if you want a weekly rhythm.</li>
<li><b>Read, then test.</b> Read "Explained simply" and the analogy, look at the diagram, then take the knowledge check. Aim for 80% before moving on.</li>
<li><b>Answer out loud.</b> For interview questions, say your answer before opening "Show answer". Compare against the main points and the interviewer's expectations.</li>
<li><b>Do one hands-on exercise per topic.</b> Architects get hired for judgement, and judgement comes from building.</li>
<li><b>Tick the topic done</b> when you can explain it to someone else. Ticks stay in this browser only.</li>
<li><b>Finish with the <a href="#/mock">mock interview</a></b>, mixing topics, until you score 75%+ twice.</li>
</ol>`,
  role: {
    title: "What these roles actually do",
    html: `<p><b>AI Solutions Architect</b>: owns the end-to-end design of AI systems. Translates a business problem into an architecture (models, data, retrieval, agents, integration, security, cost, operations), writes the design docs and decision records, and guides engineering teams to build it. Often sits between customers, product and engineering.</p>
<p><b>AI Solutions Specialist</b>: usually closer to presales and customer delivery. Runs discovery workshops, builds proofs of concept and demos, sizes and prices solutions, answers technical objections and hands a credible design to delivery. Depth in one platform (Azure, AWS or a vendor) is common.</p>
<table><tr><th>Interviewers test</th><th>How</th></tr>
<tr><td>Fundamentals</td><td>"Explain RAG vs fine-tuning", "what is a context window", "how do embeddings work"</td></tr>
<tr><td>Design judgement</td><td>"Design a document Q&amp;A system for a bank": whiteboard with requirements, trade-offs, NFRs</td></tr>
<tr><td>Production thinking</td><td>Evaluation, guardrails, observability, cost, latency, security, rollout</td></tr>
<tr><td>Cloud and platform</td><td>Which managed services, how to deploy, networking and identity basics, CI/CD</td></tr>
<tr><td>Communication</td><td>Explaining to a non-technical stakeholder, handling pushback, STAR stories</td></tr></table>`,
  },
  modules: [
    { title: "AI foundations", desc: "How LLMs work and the four ways to make them useful: prompting, retrieval, fine-tuning and agents, plus how to measure quality.",
      topics: ["llm-fundamentals", "prompt-engineering", "rag", "fine-tuning", "agents", "evaluation-llmops"] },
    { title: "AI solution architecture", desc: "Putting AI into real systems: patterns, security, governance and cost.",
      topics: ["ai-solution-architecture", "ai-security", "responsible-ai", "cost-finops"] },
    { title: "Cloud & platform", desc: "Where AI systems run and how they get shipped.",
      topics: ["cloud-fundamentals", "aws", "azure", "docker", "kubernetes", "devops-cicd", "data-vector-db"] },
    { title: "The architect role", desc: "Discovery, solutioning, system design and the interview itself.",
      topics: ["solutioning", "system-design", "behavioural-case"] },
  ],
  plan: {
    title: "12-week study plan (about 8 hours a week)",
    intro: `<p>Adjust to your pace. If you already know a topic, take its knowledge check: 80%+ means skip ahead.</p>`,
    weeks: [
      { t: "Week 1 · How LLMs work", hours: "7 h", topics: ["llm-fundamentals", "prompt-engineering"], do: ["Call one LLM API from Python and print token usage", "Write a structured-output prompt with JSON schema"] },
      { t: "Week 2 · Retrieval", hours: "9 h", topics: ["rag", "data-vector-db"], do: ["Build a small RAG over 20 PDFs with a local vector store", "Compare fixed vs semantic chunking on 10 questions"] },
      { t: "Week 3 · Customising models", hours: "6 h", topics: ["fine-tuning"], do: ["Run a LoRA fine-tune on a small model (Colab is fine)", "Write a one-page 'RAG vs fine-tune' decision note"] },
      { t: "Week 4 · Agents", hours: "8 h", topics: ["agents"], do: ["Build a tool-calling agent with two tools and a step limit", "Expose one tool through an MCP server"] },
      { t: "Week 5 · Quality and operations", hours: "7 h", topics: ["evaluation-llmops"], do: ["Create a 30-question golden set and score your RAG with an LLM judge", "Add tracing (OpenTelemetry or Phoenix)"] },
      { t: "Week 6 · Architecture", hours: "8 h", topics: ["ai-solution-architecture", "system-design"], do: ["Draw a C4 container diagram for your RAG system", "Write one ADR: which model and why"] },
      { t: "Week 7 · Security, risk and cost", hours: "8 h", topics: ["ai-security", "responsible-ai", "cost-finops"], do: ["Threat-model your agent with OWASP LLM Top 10", "Build a token cost estimate in a spreadsheet"] },
      { t: "Week 8 · Cloud foundations", hours: "6 h", topics: ["cloud-fundamentals"], do: ["Draw a VPC/VNet with private subnets and a private endpoint", "Set up a least-privilege IAM role for an app"] },
      { t: "Week 9 · Containers", hours: "8 h", topics: ["docker", "kubernetes"], do: ["Containerise your RAG API with a multi-stage Dockerfile", "Deploy it to kind or minikube with a Deployment, Service and HPA"] },
      { t: "Week 10 · Shipping", hours: "7 h", topics: ["devops-cicd"], do: ["GitHub Actions: test, build image, scan, push", "Write Terraform for one storage bucket and one secret"] },
      { t: "Week 11 · Your cloud", hours: "8 h", topics: ["aws", "azure"], do: ["Deploy the same RAG on Bedrock or Azure OpenAI (pick the one your target employers use)", "Map each component to a managed service in both clouds"] },
      { t: "Week 12 · Interview ready", hours: "10 h", topics: ["solutioning", "behavioural-case"], do: ["Prepare 6 STAR stories from your own projects", "Do the mock interview 3 times, mixing all topics", "Run one full case study out loud in 45 minutes"] },
    ],
    after: `<p>Pick one certification that matches your target employers: <b>AWS Certified Solutions Architect – Associate</b> or <b>AWS Certified AI Practitioner / Machine Learning Engineer</b>, <b>Microsoft AZ-305</b> (architect) or <b>AI-102</b> (Azure AI engineer), and optionally <b>CKA/CKAD</b> for Kubernetes. Keep building: one public project that shows RAG + evaluation + deployment beats three certificates.</p>`,
  },
  glossary: [],
  tutorPrompt: `You are my tutor and interview coach. I am preparing for AI Solutions Architect / AI Solutions Specialist interviews.

Topic: {{title}}
What it covers: {{summary}}
Key terms: {{concepts}}

Please:
1. Explain the topic in plain English with one everyday analogy, then one enterprise example.
2. Quiz me with 5 questions, one at a time. Wait for my answer, then grade it (strong / partial / missed) and explain what I missed.
3. Then ask me 2 of these interview questions as a strict interviewer would, and give feedback on structure, depth and trade-offs:
{{questions}}
4. Finish with the 3 things I should revise.`,
  certs: {
    title: "Certification map",
    intro: `<p>Certificates do not replace projects, but they help you pass HR filters and structure your study. Pick one track that matches the cloud your target employers use. Check each exam page for the current syllabus; vendors update them often.</p>`,
    items: [
      { name: "AWS Certified AI Practitioner (AIF-C01)", vendor: "AWS", level: "Foundational", why: "Quick, broad GenAI and AWS AI services vocabulary. Good first step.", url: "https://aws.amazon.com/certification/certified-ai-practitioner/", topics: ["llm-fundamentals", "rag", "aws", "responsible-ai"] },
      { name: "AWS Certified Solutions Architect – Associate (SAA-C03)", vendor: "AWS", level: "Associate", why: "The standard cloud architecture credential; most asked for in architect job posts.", url: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", topics: ["cloud-fundamentals", "aws", "system-design"] },
      { name: "AWS Certified Machine Learning Engineer – Associate", vendor: "AWS", level: "Associate", why: "Deeper ML on AWS: SageMaker, data, deployment and monitoring.", url: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/", topics: ["fine-tuning", "aws", "evaluation-llmops"] },
      { name: "Microsoft Azure AI Fundamentals (AI-900)", vendor: "Microsoft", level: "Fundamentals", why: "Entry-level Azure AI services overview.", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/", topics: ["llm-fundamentals", "azure"] },
      { name: "Microsoft Azure AI Engineer Associate (AI-102)", vendor: "Microsoft", level: "Associate", why: "Hands-on Azure OpenAI, AI Search, Document Intelligence and agents. Very relevant for AI Solutions Specialist roles at Microsoft partners.", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/", topics: ["azure", "rag", "agents", "prompt-engineering"] },
      { name: "Microsoft Azure Solutions Architect Expert (AZ-305)", vendor: "Microsoft", level: "Expert", why: "Architecture design on Azure: identity, data, networking, BC/DR. Needs AZ-104 knowledge.", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/", topics: ["cloud-fundamentals", "azure", "ai-solution-architecture", "system-design"] },
      { name: "Google Cloud Generative AI Leader", vendor: "Google Cloud", level: "Foundational", why: "Business-level GenAI strategy and Google's AI stack; useful for presales.", url: "https://cloud.google.com/learn/certification/generative-ai-leader", topics: ["llm-fundamentals", "solutioning"] },
      { name: "Certified Kubernetes Application Developer (CKAD) / Administrator (CKA)", vendor: "CNCF / Linux Foundation", level: "Professional", why: "Hands-on Kubernetes proof; valued for platform and MLOps-heavy roles.", url: "https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/", topics: ["kubernetes", "docker"] },
      { name: "HashiCorp Certified: Terraform Associate", vendor: "HashiCorp", level: "Associate", why: "Shows infrastructure-as-code skill; short and practical.", url: "https://developer.hashicorp.com/certifications/infrastructure-automation", topics: ["devops-cicd"] },
      { name: "Databricks Generative AI Engineer Associate", vendor: "Databricks", level: "Associate", why: "Builds on the Databricks GenAI courses already completed; RAG, evaluation and deployment on Databricks.", url: "https://www.databricks.com/learn/certification/genai-engineer-associate", topics: ["rag", "evaluation-llmops", "data-vector-db"] },
    ],
    after: `<p><b>Suggested order for this roadmap:</b> one fundamentals exam in your main cloud (AIF-C01 or AI-900) → the AI engineer exam in that cloud (AI-102 or the AWS ML Engineer) → the architect exam (SAA-C03 or AZ-305). Add CKAD or Terraform only if your target roles are platform-heavy.</p>`,
  },
  cases: {
    title: "Real project case studies",
    intro: `<p>Case studies from my own production work, written in the shape interviewers like: problem, solution, key decisions, result. Use them as models for your own STAR stories. Figures are rounded.</p>`,
    items: [
      { id: "vuln-triage", title: "AI vulnerability triage platform (enterprise, in production)",
        problem: "Analysts spent about 2 hours a day reading security advisories from email, GitHub and RSS to find which ones affected customer assets.",
        solution: "Pipeline that ingests advisories, uses an LLM to extract CVE, product, version and severity into a fixed JSON schema, verifies each extraction with LLM-as-Judge, sends low-confidence items to a human review queue, matches the rest against customer assets and routes them to the owning teams.",
        result: "Daily triage went from about 2 hours to about 1 minute of review, roughly 500 analyst hours a year saved.",
        decisions: ["Mostly a workflow with agentic steps only where judgement is needed, for predictability and cost", "Structured output with schema validation instead of free text", "LLM-as-Judge plus human-in-the-loop for uncertain cases rather than trusting one model call", "Tracing on every step so any routing decision can be explained"],
        talk: "agents vs workflows, LLM-as-judge, human-in-the-loop, evaluation, measurable business value",
        topics: ["agents", "evaluation-llmops", "prompt-engineering", "ai-solution-architecture"] },
      { id: "doc-rag", title: "Enterprise document RAG over technical PDFs (enterprise, in production)",
        problem: "Engineers needed answers from long technical PDFs with tables that span several pages, and wanted help drafting HLD/LLD designs.",
        solution: "RAG pipeline with layout-aware parsing that rebuilds multi-page tables, structure-aware chunking, retrieval over a vector store, answers with citations, and a drafting mode that produces HLD/LLD outlines from retrieved content.",
        result: "Answers from the source documents with page-level citations, including table content that plain text extraction lost.",
        decisions: ["Invest in parsing first: most wrong answers came from broken tables, not the model", "Keep page numbers and section headings as metadata for citations", "Evaluate with questions that target table cells specifically"],
        talk: "RAG design, chunking and parsing trade-offs, evaluation of retrieval",
        topics: ["rag", "data-vector-db", "evaluation-llmops"] },
      { id: "open-rag", title: "Full-stack document RAG platform (open source)",
        problem: "Teams wanted a self-hosted RAG stack they could run without sending documents to external APIs.",
        solution: "Self-hosted stack: Docling for parsing, LlamaIndex for retrieval, CrewAI for agent steps, PostgreSQL for storage, Ollama for local models, Arize Phoenix for tracing and OpenWebUI as the front end, packaged with Docker.",
        result: "A complete, local-first reference implementation from parsing to tracing. Source: github.com/mdism/doc_rag.",
        decisions: ["Open-weight models through Ollama for data control", "Tracing built in from day one", "Containers so the whole stack starts with one command"],
        talk: "self-hosting vs managed APIs, observability, Docker packaging",
        topics: ["rag", "docker", "evaluation-llmops", "llm-fundamentals"] },
      { id: "rpa", title: "25+ business automations (RPA era)",
        problem: "Repetitive back-office work across teams: data entry, reconciliations, report generation.",
        solution: "Automations with Automation Anywhere, UiPath and Power Automate, with Python where needed; process mapping with the people doing the work.",
        result: "About 400 hours a month saved across the automations; Bot Games Season 4 Trafica award (Automation Anywhere, 2023).",
        decisions: ["Map the process with the people who do it before automating", "Pick the steps with the biggest time saving first", "Handle exceptions explicitly with a human queue"],
        talk: "discovery, use-case prioritisation, change management, the path from RPA to agentic AI",
        topics: ["solutioning", "behavioural-case"] },
    ],
  },
});
