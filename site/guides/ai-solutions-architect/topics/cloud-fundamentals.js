PB.topic({
  id: "cloud-fundamentals",
  title: "Cloud fundamentals",
  summary: "The cloud concepts every architect needs regardless of vendor: service models, regions, networking, identity, storage, reliability and the Well-Architected pillars.",
  time: "6 h",
  why: `<p>AI solutions run on cloud platforms, and AI architect interviews include cloud questions: networking, identity, high availability, managed services. These fundamentals transfer between AWS, Azure and GCP; learn them once, then map the service names.</p>`,
  explain: `<p><b>Cloud computing</b> is renting computing resources (servers, storage, databases, AI models) on demand over the internet, paying for what you use.</p>
<h4>Service models</h4>
<ul><li><b>IaaS:</b> you rent virtual machines and networks and manage the OS upward (EC2, Azure VMs).</li>
<li><b>PaaS:</b> the provider runs the platform; you deploy code or use managed services (App Service, Elastic Beanstalk, managed databases).</li>
<li><b>SaaS:</b> finished software (Microsoft 365, Salesforce).</li>
<li><b>Serverless / FaaS:</b> run functions on events, pay per execution, no servers to manage (Lambda, Azure Functions).</li></ul>
<p><b>Shared responsibility:</b> the provider secures the cloud (hardware, data centres); you secure what you put in it (data, identities, configuration). The more managed the service, the more the provider does.</p>
<h4>Global infrastructure</h4>
<p><b>Region</b> = a geographic area (e.g. Mumbai, Central India). <b>Availability zone (AZ)</b> = separate data centres within a region with independent power and network. Spread across AZs for high availability; across regions for disaster recovery and residency.</p>
<h4>Networking basics</h4>
<ul><li><b>VPC (AWS) / VNet (Azure):</b> your private network in the cloud, split into <b>subnets</b> (public with internet route, private without).</li>
<li><b>CIDR:</b> IP ranges like 10.0.0.0/16. <b>Security groups / NSGs:</b> stateful firewalls on resources.</li>
<li><b>NAT gateway:</b> lets private resources reach out without being reachable.</li>
<li><b>Load balancer:</b> spreads traffic across instances (L4 network or L7 application).</li>
<li><b>Private endpoint / PrivateLink:</b> access managed services (like model APIs) over private IPs.</li>
<li><b>DNS, CDN, WAF, VPN / ExpressRoute / Direct Connect</b> for hybrid connectivity to on-prem.</li></ul>
<h4>Identity and access (IAM)</h4>
<p>Users, groups, <b>roles</b> and <b>policies</b>. Apps should use roles/managed identities instead of keys. Principle of <b>least privilege</b>. SSO with an identity provider (Entra ID, Okta).</p>
<h4>Storage and data</h4>
<p><b>Object</b> (S3, Blob: files, data lakes, documents for RAG), <b>block</b> (disks), <b>file</b> (shared file systems); databases: relational (RDS, Azure SQL, PostgreSQL), NoSQL (DynamoDB, Cosmos DB), caches (Redis), search (OpenSearch, AI Search).</p>
<h4>Reliability terms</h4>
<p><b>SLA</b> (provider promise), <b>SLO</b> (your target), <b>RTO</b> (how fast to recover), <b>RPO</b> (how much data you can lose). Scale <b>vertically</b> (bigger machine) or <b>horizontally</b> (more machines, autoscaling).</p>
<h4>Well-Architected pillars</h4>
<p>Operational excellence, security, reliability, performance efficiency, cost optimisation, sustainability. Use them as a checklist for every design.</p>`,
  analogy: `<p>The cloud is like <b>renting space in a serviced business park</b>. IaaS is renting an empty office (you furnish and maintain it). PaaS is a furnished office with cleaning (you just work). SaaS is booking a meeting room by the hour with everything included. Your VPC is your fenced plot; subnets are buildings, some with a front door to the street (public) and some only reachable from inside (private). IAM is the key-card system. Availability zones are separate buildings with their own power, so a fire in one does not stop work.</p>`,
  concepts: [
    { term: "IaaS / PaaS / SaaS", def: "Infrastructure, Platform and Software as a Service: increasing levels of provider management." },
    { term: "Serverless", def: "Run code or services without managing servers; scale and bill per use." },
    { term: "Shared responsibility model", def: "Provider secures the cloud infrastructure; customer secures their data, identities and configuration." },
    { term: "Region / Availability zone", def: "Geographic area / isolated data centre within it." },
    { term: "VPC / VNet", def: "Logically isolated private network in the cloud." },
    { term: "Subnet", def: "A range of IPs within a VPC; public (internet route) or private." },
    { term: "CIDR", def: "Notation for IP ranges, e.g. 10.0.0.0/16 = 65,536 addresses." },
    { term: "Security group / NSG", def: "Stateful firewall rules attached to resources or subnets." },
    { term: "Private endpoint", def: "Private IP in your network for reaching a managed service without public internet." },
    { term: "IAM role / managed identity", def: "Identity for apps with permissions, avoiding long-lived keys." },
    { term: "Least privilege", def: "Grant only the permissions needed for the task." },
    { term: "RTO / RPO", def: "Recovery time objective / recovery point objective for disaster recovery." },
    { term: "SLA / SLO", def: "Provider's contractual availability / your own service target." },
    { term: "Autoscaling", def: "Automatically adding or removing capacity based on load." },
    { term: "Landing zone", def: "Pre-configured, governed multi-account/subscription environment with networking, identity and policies." },
  ],
  diagram: { type: "layers", title: "A typical secure AI workload network", layers: [
    { t: "Edge", items: ["DNS", "CDN", "WAF", "API gateway"] },
    { t: "Public subnet", items: ["load balancer", "NAT gateway"] },
    { t: "Private app subnet", items: ["containers / functions", "autoscaling", "managed identity"] },
    { t: "Private data subnet", items: ["PostgreSQL", "vector / search index", "Redis"] },
    { t: "Private endpoints", items: ["model service", "object storage", "key vault / secrets"], tone: "o" },
    { t: "Hybrid", items: ["VPN / ExpressRoute / Direct Connect to on-prem"] } ],
    caption: "Only the edge is public. Models, data and secrets are reached over private endpoints across two or more AZs." },
  examples: [
    { title: "Map the concept to the vendor", body: `<table><tr><th>Concept</th><th>AWS</th><th>Azure</th><th>GCP</th></tr>
<tr><td>Private network</td><td>VPC</td><td>VNet</td><td>VPC</td></tr><tr><td>VMs</td><td>EC2</td><td>Virtual Machines</td><td>Compute Engine</td></tr>
<tr><td>Functions</td><td>Lambda</td><td>Functions</td><td>Cloud Run functions</td></tr><tr><td>Containers (managed)</td><td>ECS / Fargate, App Runner</td><td>Container Apps</td><td>Cloud Run</td></tr>
<tr><td>Kubernetes</td><td>EKS</td><td>AKS</td><td>GKE</td></tr><tr><td>Object storage</td><td>S3</td><td>Blob Storage</td><td>Cloud Storage</td></tr>
<tr><td>Identity</td><td>IAM, IAM Identity Center</td><td>Entra ID, managed identities</td><td>Cloud IAM</td></tr><tr><td>Secrets</td><td>Secrets Manager, KMS</td><td>Key Vault</td><td>Secret Manager, KMS</td></tr>
<tr><td>Private access</td><td>PrivateLink</td><td>Private Endpoint</td><td>Private Service Connect</td></tr><tr><td>GenAI models</td><td>Bedrock</td><td>Azure OpenAI / AI Foundry</td><td>Vertex AI</td></tr></table>` },
    { title: "CIDR quick maths", body: `<p>/16 = 65,536 IPs, /24 = 256, /28 = 16. A VPC of 10.0.0.0/16 might hold subnets 10.0.1.0/24 (public, AZ-a), 10.0.2.0/24 (public, AZ-b), 10.0.11.0/24 (private app, AZ-a), 10.0.12.0/24 (private app, AZ-b). Clouds reserve a few addresses per subnet. Plan ranges so they do not overlap with on-prem networks you will connect to.</p>` },
  ],
  starter: `<ul><li>Explain IaaS/PaaS/SaaS/serverless and shared responsibility.</li><li>Draw a VPC with public and private subnets across two AZs.</li><li>Create an IAM role for an app with least privilege.</li><li>Know RTO/RPO and SLA/SLO.</li><li>Do a free-tier lab in AWS or Azure.</li></ul>`,
  enterprise: `<ul><li><b>Landing zones</b> (AWS Control Tower, Azure Landing Zones): multi-account/subscription structure, central networking (hub-and-spoke, Transit Gateway / Virtual WAN), guardrails.</li>
<li>Policy as code (SCPs, Azure Policy), tagging standards, central logging and security tooling.</li>
<li>Hybrid connectivity and DNS design with on-prem.</li><li>DR strategies: backup-restore, pilot light, warm standby, active-active.</li>
<li>Data residency per region; sovereign cloud options.</li></ul>`,
  architecture: `<p>Prefer managed services to cut operations, unless control, portability or cost at scale says otherwise. Multi-AZ is the default for production; multi-region adds cost and complexity, so justify it with RTO/RPO. Keep AI services private behind endpoints, use identities not keys, and design with the six Well-Architected pillars as your checklist.</p>`,
  pitfalls: ["Public endpoints for databases or vector stores.", "Long-lived access keys in code.", "Single-AZ production deployments.", "Overlapping CIDR ranges that block later VPN connections.", "Not checking whether a model or service is available in the required region.", "Confusing SLA (the vendor's) with your end-to-end availability."],
  handsOn: ["Build a VPC/VNet with public/private subnets in two AZs using the console, then Terraform.", "Deploy a container in a private subnet reaching object storage through a private endpoint.", "Write an IAM policy that allows read on one bucket only."],
  cheatsheet: [["IaaS → SaaS", "more provider responsibility"], ["Region / AZ", "residency / high availability"], ["Private subnet", "no direct internet; NAT for outbound"], ["Private endpoint", "reach managed services privately"], ["Identity", "roles/managed identities, least privilege"], ["DR", "RTO time, RPO data"], ["Pillars", "ops, security, reliability, performance, cost, sustainability"], ["/24", "256 addresses"]],
  quiz: [
    { q: "In the shared responsibility model, who configures IAM permissions?", options: ["The cloud provider", "The customer", "Nobody", "The ISP"], answer: 1, why: "Identity and configuration are the customer's responsibility." },
    { q: "Why deploy across two availability zones?", options: ["Lower cost", "Survive a data-centre failure", "Data residency", "Faster builds"], answer: 1, why: "AZs are isolated failure domains." },
    { q: "How should an app access a cloud model API without traversing the internet?", options: ["Public endpoint with an API key", "Private endpoint / PrivateLink", "VPN to the vendor", "CDN"], answer: 1, why: "Private endpoints keep traffic on the private network." },
    { q: "RPO describes...", options: ["How long recovery takes", "How much data loss is acceptable", "Request throughput", "Price"], answer: 1, why: "Recovery point objective = acceptable data loss window." },
    { q: "Best way to give a container permission to read S3?", options: ["Hard-code access keys", "Attach an IAM role to the task", "Make the bucket public", "Share root credentials"], answer: 1, why: "Roles give temporary, scoped credentials." },
    { q: "How many addresses in a /24?", options: ["16", "256", "1,024", "65,536"], answer: 1, why: "2^(32-24) = 256." },
  ],
  interview: [
    { q: "Explain the difference between IaaS, PaaS, SaaS and serverless with examples.", level: "starter",
      answer: `<p>IaaS gives you virtual machines and networks; you manage OS and up (EC2, Azure VMs). PaaS manages the platform so you deploy code or use managed databases (App Service, RDS). SaaS is complete software you use (M365). Serverless runs code on demand with no server management and per-use billing (Lambda, Azure Functions). Moving right, you trade control for less operational work.</p>`,
      points: ["Definitions", "Examples", "Control vs operations trade-off", "Shared responsibility shifts"],
      expect: "Crisp definitions and a trade-off." },
    { q: "Design a highly available, secure network for an AI application.", level: "mid",
      answer: `<p>A VPC/VNet across two or three AZs. Public subnets only for the load balancer/API gateway and NAT; WAF in front. Application containers in private subnets with autoscaling and managed identities. Databases and the vector index in private data subnets, multi-AZ. Model service, object storage and secrets reached via private endpoints. Security groups allow only required ports between tiers. Logs to a central account. Hybrid link to on-prem via VPN or ExpressRoute/Direct Connect if needed. DR: backups to another region per the agreed RTO/RPO.</p>`,
      points: ["Multi-AZ", "Public edge only", "Private app and data tiers", "Private endpoints for AI/storage/secrets", "Least-privilege security groups", "Identities, not keys", "DR plan"],
      expect: "Layered network with private AI access; knowing where each component lives." },
    { q: "What is a landing zone and why does it matter for AI?", level: "senior",
      answer: `<p>A landing zone is the governed baseline cloud environment: account/subscription structure, central identity, hub networking, security and logging services, policies and tagging. For AI it means new use cases inherit private networking, approved regions, identity, logging and cost tagging automatically, so a GenAI pilot can move to production without a security re-design. AI-specific additions: approved model endpoints, quotas, an AI gateway in the hub, and policies blocking public model access.</p>`,
      points: ["Governed multi-account baseline", "Identity, network, logging, policy", "AI inherits controls", "AI-specific guardrails in the landing zone"],
      expect: "Enterprise cloud maturity and platform thinking." },
  ],
  refs: [
    { title: "AWS Well-Architected Framework", url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html", type: "docs" },
    { title: "Azure Well-Architected Framework", url: "https://learn.microsoft.com/en-us/azure/well-architected/", type: "docs" },
    { title: "AWS Cloud Practitioner Essentials (free)", url: "https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/", type: "course" },
    { title: "Microsoft Learn: Azure Fundamentals (AZ-900) path", url: "https://learn.microsoft.com/en-us/training/courses/az-900t00", type: "course" },
    { title: "Azure landing zones", url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/", type: "docs" },
    { title: "AWS shared responsibility model", url: "https://aws.amazon.com/compliance/shared-responsibility-model/", type: "docs" },
  ],
});
