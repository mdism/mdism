PB.topic({
  id: "azure",
  title: "Azure for AI solutions",
  summary: "Azure OpenAI and Azure AI Foundry, Azure AI Search, and the identity, networking and integration services that make Azure strong for enterprise AI.",
  time: "6 h",
  why: `<p>Microsoft-heavy enterprises (banks, pharma, manufacturing, government) often choose Azure because of Entra ID, Microsoft 365 and enterprise agreements. AI Solutions Specialist roles at Microsoft partners are very Azure-focused. Knowing the Azure names and the "secure baseline" pattern is essential.</p>`,
  explain: `<h4>AI services</h4>
<ul><li><b>Azure OpenAI (in Azure AI Foundry):</b> OpenAI models (GPT family, embeddings, image, audio) hosted in Azure with enterprise security, private networking, regional deployments and Microsoft's data terms.</li>
<li><b>Azure AI Foundry:</b> the platform for building AI apps and agents: model catalogue (OpenAI plus Llama, Mistral, DeepSeek, Phi and others), deployments, prompt flow, evaluation, tracing, content safety and the <b>Foundry Agent Service</b>.</li>
<li><b>Azure AI Search:</b> enterprise search with vector, keyword and <b>hybrid</b> search plus a semantic ranker; integrated vectorisation and indexers for Blob, SharePoint, SQL. The usual RAG store on Azure.</li>
<li><b>Azure AI Document Intelligence:</b> OCR and layout/table extraction, prebuilt models (invoices, IDs) and custom models.</li>
<li><b>Azure AI Content Safety:</b> harmful-content filters, <b>Prompt Shields</b> (injection detection), groundedness detection.</li>
<li><b>Azure AI Speech, Language, Translator, Vision</b> for task-specific AI.</li>
<li><b>Azure Machine Learning:</b> training, fine-tuning and hosting custom models; MLOps.</li>
<li><b>Microsoft Copilot Studio:</b> low-code agents and copilots for Teams and M365.</li></ul>
<h4>Around the model</h4>
<ul><li><b>Identity:</b> Microsoft Entra ID (SSO, groups, conditional access), <b>managed identities</b> for apps, RBAC.</li>
<li><b>Compute:</b> App Service, Azure Functions, <b>Container Apps</b>, AKS, VMs (incl. GPU).</li>
<li><b>Data:</b> Blob Storage / ADLS, Azure SQL, Cosmos DB (with vector search), PostgreSQL Flexible Server with pgvector, Redis, Fabric for analytics.</li>
<li><b>Integration:</b> API Management (also an AI gateway: token limits, load balancing across deployments, semantic caching), Service Bus, Event Grid, Logic Apps.</li>
<li><b>Security and ops:</b> Key Vault, Private Endpoints, VNet, Azure Firewall, Defender for Cloud, Azure Policy, Monitor, Application Insights, Log Analytics, Microsoft Purview (data governance).</li></ul>
<h4>The Azure "baseline" chat pattern</h4>
<p>Microsoft publishes a baseline architecture: App Service or Container Apps front end in a VNet, Azure OpenAI and AI Search behind private endpoints, managed identities everywhere (no keys), Key Vault, Application Gateway with WAF, and App Insights for monitoring. Learn it; interviewers reference it.</p>`,
  analogy: `<p>Azure for AI is like a <b>corporate campus where everyone already has a staff badge</b> (Entra ID). New AI services join the same campus, so the same badge, security desk (Defender, Policy) and building rules apply. That is why Microsoft-centric companies find it easy to say yes.</p>`,
  concepts: [
    { term: "Azure OpenAI", def: "OpenAI models hosted by Microsoft in Azure with enterprise security and regional deployment." },
    { term: "Azure AI Foundry", def: "Azure's platform for building, evaluating and running AI apps and agents with many models." },
    { term: "Deployment (Azure OpenAI)", def: "A named instance of a model in your resource with its own quota and type (standard, global, provisioned)." },
    { term: "PTU", def: "Provisioned Throughput Units: reserved Azure OpenAI capacity for predictable latency." },
    { term: "Azure AI Search", def: "Managed search with hybrid vector + keyword retrieval and semantic ranking." },
    { term: "Semantic ranker", def: "AI Search feature that re-ranks results using a language model." },
    { term: "Document Intelligence", def: "Azure OCR and document-structure extraction service." },
    { term: "Prompt Shields", def: "Azure AI Content Safety feature that detects direct and indirect prompt injection." },
    { term: "Managed identity", def: "Azure-managed identity for apps to access resources without secrets." },
    { term: "Entra ID", def: "Microsoft's cloud identity service (formerly Azure AD)." },
    { term: "API Management (AI gateway)", def: "APIM policies for token limits, load balancing, semantic caching and logging in front of models." },
    { term: "Copilot Studio", def: "Low-code tool to build agents for Teams and Microsoft 365." },
  ],
  diagram: { type: "pipeline", title: "Azure baseline RAG chat", steps: [{ t: "Users", s: "Entra ID SSO" }, { t: "App Gateway + WAF", s: "public edge" }, { t: "Container Apps / App Service", s: "in VNet, managed identity" }, { t: "API Management", s: "AI gateway, token limits" }, { t: "Azure OpenAI", s: "private endpoint", tone: "o" }, { t: "AI Search", s: "hybrid + semantic, private endpoint" }], caption: "Key Vault, App Insights and Content Safety around it; no API keys, only managed identities." },
  examples: [
    { title: "Calling Azure OpenAI with Entra ID (no keys)", lang: "python", code: `from azure.identity import DefaultAzureCredential, get_bearer_token_provider
from openai import AzureOpenAI

token = get_bearer_token_provider(DefaultAzureCredential(),
                                  "https://cognitiveservices.azure.com/.default")
client = AzureOpenAI(azure_endpoint="https://my-aoai.openai.azure.com/",
                     azure_ad_token_provider=token, api_version="2024-10-21")
r = client.chat.completions.create(
    model="gpt-4o-policy",            # your *deployment* name, not the model family
    messages=[{"role": "user", "content": "What is our travel policy for Mumbai?"}],
    temperature=0)
print(r.choices[0].message.content)` },
    { title: "Azure vs AWS names", body: `<table><tr><th>Need</th><th>Azure</th><th>AWS</th></tr><tr><td>Foundation models</td><td>Azure OpenAI / AI Foundry</td><td>Bedrock</td></tr><tr><td>RAG index</td><td>AI Search</td><td>OpenSearch / Bedrock KB</td></tr><tr><td>OCR</td><td>Document Intelligence</td><td>Textract</td></tr><tr><td>Safety filters</td><td>AI Content Safety</td><td>Bedrock Guardrails</td></tr><tr><td>Agents</td><td>Foundry Agent Service, Copilot Studio</td><td>Bedrock Agents / AgentCore</td></tr><tr><td>Custom ML</td><td>Azure Machine Learning</td><td>SageMaker</td></tr><tr><td>Gateway</td><td>API Management</td><td>API Gateway (+ custom)</td></tr><tr><td>Workflow</td><td>Logic Apps, Durable Functions</td><td>Step Functions</td></tr></table>` },
  ],
  starter: `<ul><li>Create an Azure OpenAI deployment and call it with Entra ID auth.</li><li>Build "chat on your data" with AI Search in AI Foundry.</li><li>Use Document Intelligence on a scanned PDF.</li><li>Know Entra ID, managed identity, Key Vault, private endpoint.</li></ul>`,
  enterprise: `<ul><li>Azure Landing Zone with hub-spoke networking; AI resources in spokes with private endpoints and DNS zones.</li><li>APIM as AI gateway: load balancing across regional deployments, PTU spillover to pay-as-you-go, per-team token quotas, logging to Log Analytics.</li><li>Azure Policy to block public network access and restrict regions/models.</li><li>Defender for Cloud AI threat protection; Purview for data classification and lineage.</li><li>Content filtering configuration and abuse monitoring decisions documented.</li><li>Copilot Studio for business-built agents, governed through the Power Platform admin centre.</li></ul>`,
  architecture: `<p>Azure is strongest where Microsoft 365, Entra ID and Teams are already in place. Use deployment types deliberately: global standard for best availability when residency allows, data-zone or regional for residency, PTU for steady high volume. Use AI Search's hybrid + semantic ranker instead of building your own. Copilot Studio for quick internal agents; custom Container Apps/AKS solutions for complex ones.</p>`,
  pitfalls: ["Using API keys instead of managed identities.", "Leaving public network access enabled on Azure OpenAI or AI Search.", "Confusing deployment name and model name in code.", "Hitting regional quota limits without a multi-deployment strategy.", "Forgetting private DNS zones, so private endpoints do not resolve."],
  handsOn: ["Deploy the Azure baseline chat reference implementation (or a simplified version) with Bicep or Terraform.", "Put APIM in front of two Azure OpenAI deployments and load-balance.", "Enable Prompt Shields and test with an injection in a document."],
  cheatsheet: [["Models", "Azure OpenAI / AI Foundry"], ["RAG index", "AI Search (hybrid + semantic ranker)"], ["OCR", "Document Intelligence"], ["Safety", "Content Safety, Prompt Shields"], ["Identity", "Entra ID + managed identities"], ["Gateway", "API Management AI policies"], ["Capacity", "standard / global / data zone / PTU"], ["Low-code", "Copilot Studio"], ["Certs", "AI-102, AZ-305, AI-900"]],
  quiz: [
    { q: "Best way for an Azure app to call Azure OpenAI without secrets?", options: ["Store the key in app settings", "Managed identity with Entra ID auth", "Public endpoint", "Shared key in Git"], answer: 1, why: "Managed identities avoid secrets entirely." },
    { q: "The usual RAG store on Azure is...", options: ["Azure Files", "Azure AI Search", "Azure DevOps", "Azure Monitor"], answer: 1, why: "AI Search offers hybrid vector + keyword and semantic ranking." },
    { q: "Prompt Shields helps detect...", options: ["Cost spikes", "Prompt injection attacks", "Slow queries", "Expired certificates"], answer: 1, why: "It is part of Azure AI Content Safety." },
    { q: "PTU stands for...", options: ["Private Token Usage", "Provisioned Throughput Units", "Prompt Tuning Utility", "Public Tenant User"], answer: 1, why: "Reserved Azure OpenAI capacity." },
    { q: "Which service can act as an AI gateway with token limits and load balancing?", options: ["Azure API Management", "Azure Blob Storage", "Azure DNS", "Azure Bastion"], answer: 0, why: "APIM has GenAI gateway policies." },
  ],
  interview: [
    { q: "Describe a secure baseline for an Azure OpenAI chat application.", level: "mid",
      answer: `<p>Front end on App Service or Container Apps integrated into a VNet, behind Application Gateway with WAF. Users authenticate with Entra ID. The app uses a managed identity to call Azure OpenAI and AI Search, both with public access disabled and private endpoints plus private DNS zones. Secrets (if any) in Key Vault. APIM optionally as AI gateway for quotas and logging. Content Safety filters and Prompt Shields on. Application Insights for traces, Log Analytics for logs, Defender for Cloud for posture, Azure Policy to enforce private access. Deployed with Bicep/Terraform through CI/CD.</p>`,
      points: ["VNet integration", "App Gateway + WAF", "Entra ID + managed identity", "Private endpoints + DNS", "Key Vault", "Content Safety", "Monitoring + Policy + IaC"],
      expect: "Knowledge of the Microsoft baseline pattern and zero-secret design." },
    { q: "Your Azure OpenAI deployment returns 429 errors at peak. What do you do?", level: "mid",
      answer: `<p>429 means rate or quota limits (tokens or requests per minute). Short term: retries with exponential backoff and respect for retry-after headers, and smaller prompts/max_tokens. Structural: increase quota, add deployments in other regions or use global deployments, load-balance them via APIM with circuit breaking, buy PTUs for the base load with spillover to standard, cache frequent responses, and move non-urgent work to batch.</p>`,
      points: ["Identify TPM/RPM limits", "Backoff + retry-after", "More quota/regions/global", "APIM load balancing", "PTU + spillover", "Caching and batch"],
      expect: "Capacity planning beyond 'add retries'." },
    { q: "When would you recommend Copilot Studio vs a custom build?", level: "senior",
      answer: `<p>Copilot Studio when the agent lives in Teams/M365, uses standard connectors, needs to be built or maintained by business makers, and the logic is moderate. A custom build (Foundry Agent Service, Semantic Kernel or LangGraph on Container Apps/AKS) when you need complex orchestration, custom retrieval, strict evaluation and CI/CD, non-Microsoft channels, or fine control of cost and models. Both can share AI Search indexes and governance.</p>`,
      points: ["Channel and users", "Maker vs developer", "Complexity of logic", "Evaluation/CI needs", "Shared components"],
      expect: "Pragmatic platform choice, typical for Microsoft partner specialists." },
  ],
  refs: [
    { title: "Azure OpenAI documentation", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/openai/", type: "docs" },
    { title: "Azure AI Foundry documentation", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/", type: "docs" },
    { title: "Azure AI Search: RAG overview", url: "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview", type: "docs" },
    { title: "Baseline Azure AI Foundry chat reference architecture", url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/baseline-azure-ai-foundry-chat", type: "docs" },
    { title: "Azure API Management GenAI gateway capabilities", url: "https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities", type: "docs" },
    { title: "Exam AI-102: Azure AI Engineer Associate", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/", type: "cert" },
    { title: "Exam AZ-305: Azure Solutions Architect Expert", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/", type: "cert" },
  ],
});
