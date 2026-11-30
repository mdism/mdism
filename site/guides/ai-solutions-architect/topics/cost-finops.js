PB.topic({
  id: "cost-finops",
  title: "Cost & FinOps for AI",
  summary: "Estimating, controlling and explaining what an AI solution costs, from tokens to GPUs to people.",
  time: "3 h",
  why: `<p>"How much will this cost?" is asked in every presales meeting and every architecture review. An architect who can produce a defensible estimate and a list of cost levers wins trust. Runaway token bills are also a common reason pilots get stopped.</p>`,
  explain: `<p>AI cost has more parts than people expect:</p>
<ul><li><b>Model usage:</b> priced per million input and output tokens (output is typically several times more expensive). Images, audio and "thinking" tokens are billed too.</li>
<li><b>Embeddings:</b> one-off for indexing, plus per query; cheap per token but large corpora add up.</li>
<li><b>Infrastructure:</b> vector/search service, databases, app hosting, networking, logging/observability storage.</li>
<li><b>Self-hosting:</b> GPUs (by the hour, often idle), plus the engineers to run them.</li>
<li><b>Evaluation and guardrails:</b> judge models and safety checks also consume tokens.</li>
<li><b>People:</b> build, operations, content owners, human reviewers.</li></ul>
<h4>Estimating token cost</h4>
<p><b>Monthly cost ≈ requests per month × (input tokens × input price + output tokens × output price)</b>. Input includes system prompt, history and retrieved chunks, so RAG prompts are often 3,000–8,000 tokens even for short questions.</p>
<h4>The cost levers</h4>
<ol><li><b>Right-size the model:</b> small model for simple tasks; route only hard ones to large models.</li>
<li><b>Shrink prompts:</b> fewer, better chunks; summarise history; trim instructions.</li>
<li><b>Prompt caching:</b> providers discount repeated prompt prefixes heavily.</li>
<li><b>Response caching:</b> exact or semantic cache for frequent questions.</li>
<li><b>Batch APIs:</b> large discounts for non-urgent work.</li>
<li><b>Limit output:</b> max_tokens, concise formats.</li>
<li><b>Provisioned vs on-demand:</b> reserved throughput for steady high volume; pay-as-you-go for spiky or small loads.</li>
<li><b>Self-host only at scale</b> when utilisation is high and data rules require it.</li></ol>
<h4>FinOps practice</h4>
<p>FinOps is the discipline of making cloud spend visible, owned and optimised: <b>Inform</b> (tag and attribute costs to teams and use cases), <b>Optimise</b> (apply levers), <b>Operate</b> (budgets, alerts, reviews). For AI, track <b>unit cost</b>: cost per conversation, per document, per resolved ticket, and compare with the value created.</p>`,
  analogy: `<p>LLM tokens are like a <b>taxi meter</b>: you pay for distance in (reading the prompt) and a higher rate for distance out (writing the answer). Long detours (huge prompts), taking a limousine for a short trip (big model for a simple task), and not sharing rides (no caching) all raise the bill. Batch APIs are the overnight bus: slower, much cheaper.</p>`,
  concepts: [
    { term: "Cost per million tokens", def: "Standard LLM pricing unit, separate rates for input and output." },
    { term: "Unit economics", def: "Cost per business unit (conversation, document, ticket) compared with the value it creates." },
    { term: "Prompt caching", def: "Provider feature that charges much less for a repeated prompt prefix." },
    { term: "Semantic caching", def: "Return a cached answer when a new question is close in meaning to a previous one." },
    { term: "Batch API", def: "Submit many requests for asynchronous processing at a discount." },
    { term: "Provisioned throughput", def: "Reserved model capacity at a fixed price for predictable performance." },
    { term: "Model routing / cascading", def: "Send requests to the cheapest model likely to succeed; escalate if needed." },
    { term: "FinOps", def: "Practice of cloud financial management: Inform, Optimise, Operate." },
    { term: "Chargeback / showback", def: "Billing (or showing) cost to the business units that consume it." },
    { term: "GPU utilisation", def: "Share of time paid GPUs are actually busy; low utilisation makes self-hosting expensive." },
    { term: "TCO", def: "Total cost of ownership including people, operations and maintenance, not just licences." },
  ],
  diagram: { type: "layers", title: "Where AI money goes", layers: [
    { t: "Model calls", items: ["input tokens", "output tokens", "thinking tokens", "images/audio"], tone: "o" },
    { t: "Retrieval", items: ["embeddings", "vector/search service", "storage"] },
    { t: "Platform", items: ["app hosting", "gateway", "logs and traces", "networking"] },
    { t: "Quality & safety", items: ["judge models", "guardrails", "red teaming"] },
    { t: "People", items: ["build team", "ops", "content owners", "reviewers"] } ] },
  examples: [
    { title: "Worked estimate (illustrative prices)", body: `<p>Policy assistant: 2,000 employees × 5 questions/day × 22 days = <b>220,000 requests/month</b>. Each request: 4,000 input tokens (system + 5 chunks + history) and 400 output tokens.</p>
<p>Input: 220,000 × 4,000 = 880M tokens. Output: 220,000 × 400 = 88M tokens. At an <i>example</i> price of $3 per 1M input and $15 per 1M output: 880 × $3 + 88 × $15 = $2,640 + $1,320 = <b>≈ $3,960/month</b> for model calls.</p>
<p>Levers: caching the 1,500-token system prompt, routing 60% of simple questions to a model 10× cheaper, and cutting chunks from 5 to 3 could bring this under $1,500. <i>Always check current provider pricing; numbers change often.</i></p>` },
    { title: "Cost estimate as code", lang: "python", code: `def monthly_cost(req, in_tok, out_tok, in_price, out_price, cache_hit=0.0, cached_discount=0.9):
    # prices are per 1M tokens
    effective_in = in_tok * (1 - cache_hit * cached_discount)
    return req * (effective_in * in_price + out_tok * out_price) / 1_000_000

print(monthly_cost(220_000, 4000, 400, 3, 15))                  # ~3960
print(monthly_cost(220_000, 4000, 400, 3, 15, cache_hit=0.35))  # with prefix caching` },
  ],
  starter: `<ul><li>Estimate cost for one use case with the formula.</li><li>Log token usage per request from day one.</li><li>Set max_tokens and budgets/alerts in the provider console.</li></ul>`,
  enterprise: `<ul><li>Cost attribution by use case/team via the AI gateway (keys or tags).</li><li>Unit cost dashboards and monthly reviews with business owners.</li><li>Policies: default small models, approval for large models at scale.</li><li>Commit/reserved capacity negotiations and provisioned throughput planning.</li><li>Build vs buy and self-host TCO analysis including people.</li><li>Showback/chargeback to business units.</li></ul>`,
  architecture: `<p>Cost is an architectural property: design with routing, caching and batch paths from the start. Self-hosting trades per-token cost for fixed GPU and people cost; it only wins at high, steady utilisation or when regulation requires it. Show the business a <b>cost per outcome</b> next to value (hours saved × hourly cost), which turns a cost discussion into an ROI discussion.</p>`,
  pitfalls: ["Estimating with the question length only, forgetting system prompt and retrieved context.", "Ignoring output and reasoning token cost.", "Using the largest model for every request.", "No per-team attribution, so nobody owns the bill.", "Self-hosting GPUs that sit idle 80% of the time.", "No budget alerts; a loop or abuse runs up a huge bill."],
  handsOn: ["Build a spreadsheet estimator with requests, tokens, prices, cache rate and routing split.", "Measure real token usage of your RAG over 50 questions and compare with your estimate.", "Implement a simple semantic cache and measure hit rate."],
  cheatsheet: [["Formula", "req × (in × p_in + out × p_out)"], ["RAG prompt", "often 3–8k input tokens"], ["Output", "priced several × input"], ["Top levers", "smaller model, fewer tokens, caching, batch"], ["Provisioned", "steady high volume"], ["Self-host", "only at high utilisation or by regulation"], ["Track", "cost per conversation/document/ticket"], ["FinOps", "Inform · Optimise · Operate"]],
  quiz: [
    { q: "Which usually dominates input tokens in a RAG request?", options: ["The user question", "System prompt + retrieved chunks + history", "The model name", "Metadata"], answer: 1, why: "Context is much larger than the question." },
    { q: "Best lever for 100,000 nightly document summaries?", options: ["Bigger model", "Batch API", "Higher temperature", "More chunks"], answer: 1, why: "Batch processing gives large discounts for non-urgent work." },
    { q: "Prompt caching helps most when...", options: ["Every prompt is unique", "A long prefix (system prompt, documents) repeats across calls", "Output is long", "Using images"], answer: 1, why: "Discount applies to repeated prefixes." },
    { q: "Self-hosting an open model is usually cheapest when...", options: ["Traffic is low and spiky", "GPU utilisation is high and steady", "You have no ML engineers", "During pilots"], answer: 1, why: "Idle GPUs are expensive; fixed costs need volume." },
    { q: "A useful unit cost metric is...", options: ["Total monthly bill", "Cost per resolved ticket", "Number of models", "GPU count"], answer: 1, why: "Ties cost to business value." },
  ],
  interview: [
    { q: "How would you estimate the cost of a GenAI solution for a client?", level: "mid",
      answer: `<p>Start with usage assumptions agreed with the client: users, requests per user, seasonality. Measure or estimate tokens per request from a prototype (system prompt, retrieved context, history, output). Multiply by current model prices, add embeddings, vector/search, hosting, observability, guardrails and evaluation, then people and support. Present a range (low/expected/high), list assumptions, show unit cost per conversation, and show the levers (routing, caching, batch) with their effect. Revisit after the pilot with real data.</p>`,
      points: ["Agreed usage assumptions", "Tokens per request from a prototype", "All cost components incl. people", "Range + assumptions", "Unit cost", "Optimisation levers", "Re-estimate after pilot"],
      expect: "A transparent, assumption-driven estimate and cost awareness built into design." },
    { q: "Your AI bill tripled last month. What do you do?", level: "mid",
      answer: `<p>Use gateway and provider logs to break cost down by use case, model, team and day. Look for causes: traffic growth, a prompt change that added context, a switch to a pricier model, runaway agent loops, retries, abuse, or missing cache. Fix the cause, then add guardrails: budgets and alerts per use case, rate limits, step limits on agents, max_tokens, routing to cheaper models, and caching. Report unit cost trends to owners.</p>`,
      points: ["Attribute by use case/model/team", "Find the driver", "Fix root cause", "Budgets, alerts, limits", "Routing and caching", "Ongoing unit-cost reporting"],
      expect: "Data-driven investigation and preventive controls." },
    { q: "When would you recommend provisioned throughput or self-hosting over pay-as-you-go?", level: "senior",
      answer: `<p>Provisioned throughput when traffic is steady and high enough that the reserved price beats on-demand, or when guaranteed latency and capacity matter (no rate-limit surprises). Self-hosting when data cannot leave the customer's environment, when a tuned open model meets quality, and when utilisation is high enough to cover GPUs plus the team to run them. Otherwise pay-as-you-go keeps cost variable and avoids operational burden. Base the decision on a TCO model with real usage data.</p>`,
      points: ["Steady volume → provisioned", "Latency/capacity guarantees", "Data control + utilisation → self-host", "Include people in TCO", "Decide with real usage"],
      expect: "Clear criteria and a TCO mindset." },
  ],
  refs: [
    { title: "FinOps Foundation: FinOps for AI", url: "https://www.finops.org/wg/finops-for-ai-overview/", type: "guide" },
    { title: "Anthropic pricing", url: "https://www.anthropic.com/pricing", type: "docs" },
    { title: "OpenAI pricing", url: "https://openai.com/api/pricing/", type: "docs" },
    { title: "Amazon Bedrock pricing", url: "https://aws.amazon.com/bedrock/pricing/", type: "docs" },
    { title: "Azure OpenAI pricing", url: "https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/", type: "docs" },
    { title: "Anthropic: prompt caching", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching", type: "docs" },
  ],
});
