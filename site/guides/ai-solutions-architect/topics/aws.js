PB.topic({
  id: "aws",
  title: "AWS for AI solutions",
  summary: "The AWS services an AI architect uses most: Bedrock, SageMaker, and the compute, data, security and integration services around them.",
  time: "6 h",
  why: `<p>Many enterprises run on AWS. You should be able to draw a GenAI architecture with AWS service names, explain when to use Bedrock vs SageMaker, and cover security and networking the AWS way.</p>`,
  explain: `<h4>AI services</h4>
<ul><li><b>Amazon Bedrock:</b> fully managed access to foundation models (Anthropic Claude, Meta Llama, Mistral, Amazon Nova, Cohere and others) through one API. Includes <b>Knowledge Bases</b> (managed RAG), <b>Agents</b>, <b>Guardrails</b>, model evaluation, fine-tuning for some models, prompt management, batch inference and provisioned throughput. Data is not used to train the base models.</li>
<li><b>Amazon Bedrock AgentCore:</b> services to run and operate agents in production (runtime, memory, identity, gateway to tools, observability).</li>
<li><b>Amazon SageMaker AI:</b> build, train, tune and host your own ML models and open-weight LLMs (JumpStart catalogue, training jobs, endpoints, pipelines, model registry).</li>
<li><b>Amazon Q:</b> AWS's ready-made assistants (Q Business for enterprise data, Q Developer for code).</li>
<li><b>Task AI services:</b> Textract (documents/OCR), Comprehend (NLP, PII detection), Transcribe (speech-to-text), Polly (text-to-speech), Translate, Rekognition (images), Kendra (enterprise search).</li></ul>
<h4>Around the model</h4>
<ul><li><b>Compute:</b> Lambda (serverless), ECS/Fargate (containers), EKS (Kubernetes), EC2 (incl. GPU instances), App Runner.</li>
<li><b>Data:</b> S3 (documents, data lake), RDS/Aurora PostgreSQL with pgvector, DynamoDB, OpenSearch Service/Serverless (vector + keyword), ElastiCache, Neptune (graph), S3 Vectors.</li>
<li><b>Integration:</b> API Gateway, SQS, SNS, EventBridge, Step Functions (workflows), AppFlow.</li>
<li><b>Security:</b> IAM, IAM Identity Center, KMS, Secrets Manager, VPC endpoints/PrivateLink, WAF, GuardDuty, Macie (PII in S3), CloudTrail.</li>
<li><b>Operations:</b> CloudWatch (logs, metrics), X-Ray, CloudFormation/CDK, Organizations, Control Tower, Cost Explorer, Budgets.</li></ul>
<h4>Bedrock vs SageMaker in one line</h4>
<p><b>Bedrock</b> when you want to <i>use</i> foundation models via API with minimal operations. <b>SageMaker</b> when you need to <i>train, tune or host</i> your own models with control over infrastructure.</p>`,
  analogy: `<p>Bedrock is a <b>restaurant with a menu of top chefs</b>: you order and eat, no kitchen to run. SageMaker is <b>renting a fully equipped professional kitchen</b>: you can cook anything, but you manage the cooking. Most enterprise GenAI starts in the restaurant and only rents the kitchen for special dishes.</p>`,
  concepts: [
    { term: "Amazon Bedrock", def: "Managed service providing API access to many foundation models plus RAG, agents, guardrails and evaluation." },
    { term: "Bedrock Knowledge Bases", def: "Managed RAG: ingest from S3 and other sources, chunk, embed, store in a vector store and retrieve." },
    { term: "Bedrock Guardrails", def: "Configurable content filters, denied topics, PII redaction and grounding checks for model input/output." },
    { term: "Bedrock Agents / AgentCore", def: "Managed building and running of tool-using agents in production." },
    { term: "SageMaker AI", def: "Platform to build, train, tune, deploy and monitor ML models and self-hosted LLMs." },
    { term: "Amazon Q Business", def: "Managed generative AI assistant over company data sources." },
    { term: "Textract", def: "Extracts text, forms and tables from scanned documents." },
    { term: "OpenSearch Serverless", def: "Managed search with vector support, common as a RAG store." },
    { term: "Step Functions", def: "Serverless workflow orchestration of AWS services and Lambdas." },
    { term: "VPC endpoint (PrivateLink)", def: "Private connectivity from a VPC to AWS services like Bedrock and S3." },
    { term: "Provisioned Throughput", def: "Reserved Bedrock model capacity for consistent performance." },
    { term: "AWS Control Tower", def: "Sets up and governs a multi-account landing zone." },
  ],
  diagram: { type: "pipeline", title: "RAG on AWS (serverless)", steps: [{ t: "Users", s: "Cognito / Identity Center" }, { t: "API Gateway", s: "+ WAF" }, { t: "Lambda / ECS", s: "orchestrator" }, { t: "Bedrock KB", s: "S3 → OpenSearch Serverless" }, { t: "Bedrock model", s: "+ Guardrails", tone: "o" }, { t: "CloudWatch", s: "logs, metrics, X-Ray" }], caption: "Documents in S3, ingestion by Knowledge Bases, all service calls through VPC endpoints." },
  examples: [
    { title: "Calling a model on Bedrock (boto3 Converse API)", lang: "python", code: `import boto3
brt = boto3.client("bedrock-runtime", region_name="ap-south-1")   # Mumbai
resp = brt.converse(
    modelId="anthropic.claude-sonnet-4-5-20250929-v1:0",          # check model IDs/regions
    messages=[{"role": "user", "content": [{"text": "Summarise our leave policy in 3 bullets."}]}],
    inferenceConfig={"maxTokens": 300, "temperature": 0},
    guardrailConfig={"guardrailIdentifier": "gr-policy", "guardrailVersion": "1"},
)
print(resp["output"]["message"]["content"][0]["text"])
print(resp["usage"])` },
    { title: "Document processing pipeline on AWS", body: `<p>S3 upload → EventBridge → Step Functions: Textract (OCR, tables) → Lambda chunks and calls Bedrock for JSON extraction → validation Lambda → low-confidence items to a review queue (SQS + A2I or a small review UI) → results to DynamoDB/Aurora → notification via SNS. Asynchronous, retryable, auditable.</p>` },
    { title: "Choosing a vector store on AWS", body: `<table><tr><th>Option</th><th>Use when</th></tr><tr><td>OpenSearch Serverless</td><td>Hybrid search at scale, Bedrock KB default</td></tr><tr><td>Aurora PostgreSQL + pgvector</td><td>You already use Postgres; moderate scale; joins with app data</td></tr><tr><td>S3 Vectors</td><td>Very large, cost-sensitive, less latency-critical collections</td></tr><tr><td>Third-party (Pinecone, MongoDB Atlas)</td><td>Existing standard or specific features</td></tr></table>` },
  ],
  starter: `<ul><li>Enable a model in Bedrock and call it with the Converse API.</li><li>Create a Knowledge Base over an S3 folder and test retrieval.</li><li>Add a Guardrail with PII redaction.</li><li>Know Lambda, S3, IAM roles, API Gateway, CloudWatch.</li></ul>`,
  enterprise: `<ul><li>Multi-account setup with Control Tower; a shared GenAI platform account.</li><li>Bedrock via VPC interface endpoints; SCPs restricting allowed models and regions.</li><li>Cross-region inference profiles and provisioned throughput for capacity.</li><li>Central logging of model invocations (Bedrock invocation logging to S3/CloudWatch) with KMS.</li><li>Cost allocation tags and application inference profiles for chargeback.</li><li>SageMaker for custom/open models with model registry and approval workflow.</li></ul>`,
  architecture: `<p>Prefer Bedrock for most GenAI: less ops, many models, enterprise controls. Choose SageMaker or EKS with GPUs when you need a specific open model, custom fine-tunes beyond Bedrock's options, or full control of serving. Managed RAG (Knowledge Bases) is fast to start; custom pipelines give more control over parsing and chunking. Check model availability per region (e.g. Mumbai) and use cross-region inference where residency rules allow.</p>`,
  pitfalls: ["Assuming every model is available in every region.", "Using long-lived IAM user keys instead of roles.", "Calling Bedrock over the public internet when a VPC endpoint is required.", "Forgetting to enable invocation logging (or logging PII without controls).", "Building on SageMaker when Bedrock would do, adding ops burden."],
  handsOn: ["Build the serverless RAG above with Bedrock KB in the free tier/low budget.", "Add Bedrock Guardrails and test with prompts containing PII.", "Write the architecture as a CDK or Terraform stack."],
  cheatsheet: [["Use models", "Bedrock (Converse API)"], ["Managed RAG", "Bedrock Knowledge Bases"], ["Safety", "Bedrock Guardrails"], ["Agents", "Bedrock Agents / AgentCore"], ["Own models", "SageMaker AI, EKS + GPUs"], ["Docs/OCR", "Textract"], ["Vectors", "OpenSearch Serverless, Aurora pgvector, S3 Vectors"], ["Private", "VPC endpoints, KMS, IAM roles"], ["Workflow", "Step Functions, EventBridge, SQS"]],
  quiz: [
    { q: "Which AWS service gives API access to Claude, Llama and Mistral models?", options: ["SageMaker Studio", "Amazon Bedrock", "Amazon Kendra", "AWS Glue"], answer: 1, why: "Bedrock hosts many foundation models behind one API." },
    { q: "Managed RAG on AWS is offered by...", options: ["Bedrock Knowledge Bases", "CloudFront", "Athena", "Route 53"], answer: 0, why: "Knowledge Bases handles ingestion, embedding and retrieval." },
    { q: "To extract tables from scanned PDFs on AWS you would use...", options: ["Polly", "Textract", "Translate", "Macie"], answer: 1, why: "Textract does OCR plus forms and tables." },
    { q: "When choose SageMaker over Bedrock?", options: ["Simple chatbot", "Need to train or host your own or custom open model with infrastructure control", "Need guardrails", "Need low ops"], answer: 1, why: "SageMaker is for building/hosting your own models." },
    { q: "Private access from a VPC to Bedrock uses...", options: ["Internet gateway", "VPC interface endpoint (PrivateLink)", "CloudFront", "Elastic IP"], answer: 1, why: "PrivateLink endpoints keep traffic private." },
    { q: "Orchestrating Textract → Lambda → Bedrock → review is best done with...", options: ["Step Functions", "Route 53", "IAM", "CloudTrail"], answer: 0, why: "Step Functions coordinates multi-step workflows with retries." },
  ],
  interview: [
    { q: "Design a document Q&A solution on AWS.", level: "mid",
      answer: `<p>Documents land in S3 (encrypted with KMS, Macie scans for PII). A Bedrock Knowledge Base ingests them (or a custom pipeline with Textract for scanned files), embeds with a Titan or Cohere embedding model and stores in OpenSearch Serverless with metadata. Users authenticate through Cognito or IAM Identity Center; API Gateway with WAF fronts a Lambda or ECS orchestrator that calls the Knowledge Base retrieve API with metadata filters, then a Bedrock model with Guardrails. All calls use VPC endpoints. CloudWatch and X-Ray for logs and traces, invocation logging for audit, Budgets for cost alerts. Infrastructure in CDK/Terraform.</p>`,
      points: ["S3 + KMS + Macie", "Knowledge Bases or custom ingestion", "OpenSearch Serverless", "Auth + API Gateway + WAF", "Bedrock + Guardrails", "VPC endpoints", "Observability, audit, budgets, IaC"],
      expect: "Correct service mapping with security and operations included." },
    { q: "Bedrock vs SageMaker: how do you choose?", level: "starter",
      answer: `<p>Bedrock for consuming foundation models through a managed API with built-in RAG, agents and guardrails; minimal operations. SageMaker when you need to train or fine-tune beyond what Bedrock supports, host a specific open-weight model, control instance types and serving stack, or run classic ML pipelines. Many solutions use both: Bedrock for the LLM and SageMaker for a custom classifier.</p>`,
      points: ["Use vs build", "Ops burden", "Model choice and control", "Can combine"],
      expect: "Clear decision criteria." },
    { q: "How do you control which models teams can use on AWS?", level: "senior",
      answer: `<p>Use AWS Organizations SCPs and IAM policies to allow only approved Bedrock model IDs and regions; deploy models through a shared platform account with application inference profiles per team for cost attribution; route access through an internal AI gateway; require VPC endpoints with endpoint policies; enable invocation logging centrally; and review the approved model list through governance.</p>`,
      points: ["SCPs and IAM conditions on model IDs", "Region restrictions", "Shared platform account", "Inference profiles + tags", "Endpoint policies", "Central logging"],
      expect: "Policy-based governance at org level." },
  ],
  refs: [
    { title: "Amazon Bedrock user guide", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html", type: "docs" },
    { title: "Bedrock Knowledge Bases", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html", type: "docs" },
    { title: "Bedrock Guardrails", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html", type: "docs" },
    { title: "Amazon SageMaker AI developer guide", url: "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html", type: "docs" },
    { title: "AWS Skill Builder (free courses)", url: "https://skillbuilder.aws/", type: "course" },
    { title: "AWS Certified Solutions Architect – Associate", url: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", type: "cert" },
    { title: "AWS Certified AI Practitioner", url: "https://aws.amazon.com/certification/certified-ai-practitioner/", type: "cert" },
  ],
});
