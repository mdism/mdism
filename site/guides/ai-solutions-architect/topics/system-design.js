PB.topic({
  id: "system-design",
  title: "System design essentials",
  summary: "Scalability, APIs, caching, queues, databases and resilience patterns, and a repeatable method for system design interviews.",
  time: "6 h",
  why: `<p>AI architect interviews usually include a whiteboard design ("design a chatbot for 1 million users", "design a document processing system"). You need classic distributed-systems building blocks plus a structured way to run the conversation in 45 minutes.</p>`,
  explain: `<h4>A method for any design question</h4>
<ol><li><b>Clarify requirements</b> (5 min): users, use cases, scale, latency, consistency, security, constraints.</li>
<li><b>Estimate</b> (3 min): requests per second, data size, tokens, storage growth.</li>
<li><b>High-level design</b> (10 min): main components and data flow on the board.</li>
<li><b>Deep dive</b> (15 min): the hard parts (retrieval quality, scaling the model tier, data freshness).</li>
<li><b>Trade-offs and failure modes</b> (7 min): what breaks, how you know, how it recovers.</li>
<li><b>Wrap up</b>: summarise, list what you would do next.</li></ol>
<h4>Building blocks</h4>
<ul><li><b>Load balancer</b> and <b>stateless services</b> so you can scale horizontally.</li>
<li><b>APIs:</b> REST (resources, HTTP verbs), gRPC (fast, typed, internal), WebSockets / Server-Sent Events for streaming LLM output; versioning, pagination, idempotency keys, rate limiting.</li>
<li><b>Caching:</b> CDN for static content; Redis for sessions and hot data; LLM response and semantic caches. Think about invalidation and TTLs.</li>
<li><b>Queues and streams:</b> SQS, Service Bus, Kafka for decoupling, smoothing spikes and retries (dead-letter queues).</li>
<li><b>Databases:</b> relational for transactions; NoSQL for scale and flexible schema; search engines for text; vector stores for similarity. <b>Replication</b> for reads and availability, <b>partitioning/sharding</b> for scale.</li>
<li><b>Consistency:</b> strong vs eventual; the <b>CAP theorem</b> (during a network partition you choose consistency or availability).</li>
<li><b>Resilience:</b> timeouts, retries with exponential backoff and jitter, circuit breakers, bulkheads, graceful degradation, idempotency.</li>
<li><b>Observability:</b> logs, metrics, traces; SLOs and alerts.</li></ul>
<h4>LLM-specific design points</h4>
<p>The model tier is slow (seconds) and rate-limited, so: stream responses, run long jobs async, queue and prioritise, cache aggressively, route to multiple deployments, and set per-user quotas. Conversation state lives in your database, not the model.</p>`,
  analogy: `<p>System design is <b>city planning</b>. Load balancers are traffic police spreading cars across lanes; caches are corner shops so people do not drive to the warehouse for milk; queues are waiting rooms so the clinic is not overwhelmed; replication is having several fire stations; circuit breakers are closing a bridge before it collapses rather than letting traffic pile onto it.</p>`,
  concepts: [
    { term: "Horizontal scaling", def: "Adding more instances behind a load balancer; needs stateless services." },
    { term: "Stateless service", def: "Keeps no per-user state in memory, so any instance can serve any request." },
    { term: "Cache / TTL", def: "Fast store of recent results / time after which a cached item expires." },
    { term: "Message queue", def: "Buffer that decouples producers and consumers, enabling async processing and retries." },
    { term: "Dead-letter queue", def: "Where messages go after repeated processing failures, for inspection." },
    { term: "Idempotency", def: "Repeating an operation has the same effect as doing it once; key for safe retries." },
    { term: "Sharding", def: "Splitting data across multiple databases by a key." },
    { term: "Replication", def: "Copies of data on several nodes for availability and read scaling." },
    { term: "CAP theorem", def: "In a network partition a distributed system must choose consistency or availability." },
    { term: "Eventual consistency", def: "Replicas converge over time; reads may briefly be stale." },
    { term: "Circuit breaker", def: "Stops calling a failing dependency for a while to prevent cascading failures." },
    { term: "Backoff with jitter", def: "Waiting progressively longer, with randomness, between retries." },
    { term: "Server-Sent Events", def: "One-way HTTP streaming from server to client; common for streaming LLM tokens." },
    { term: "Rate limiting", def: "Capping requests per user or client in a time window." },
  ],
  diagram: { type: "layers", title: "Chat assistant for 1M users: building blocks", layers: [
    { t: "Client", items: ["web / mobile", "SSE streaming"] },
    { t: "Edge", items: ["CDN", "WAF", "API gateway", "rate limits"] },
    { t: "Stateless services", items: ["chat API × N", "autoscaling", "auth"] },
    { t: "Async", items: ["queue", "workers", "DLQ"] },
    { t: "Model tier", items: ["AI gateway", "multi-region deployments", "semantic cache"], tone: "o" },
    { t: "State", items: ["conversations DB", "Redis sessions", "vector index", "object storage"] } ] },
  examples: [
    { title: "Back-of-envelope estimate", body: `<p>1M registered users, 10% daily active = 100k DAU, 8 messages each = 800k messages/day ≈ <b>9 messages/second</b> average, peak 5× ≈ <b>45/s</b>. Each message ~3,000 input + 300 output tokens → peak ≈ 135k input tokens/s and 13.5k output tokens/s: check model TPM quotas (that is ~8M input tokens per minute at peak, so you need multiple deployments or provisioned capacity). Storage: 800k × 2 KB ≈ 1.6 GB/day of conversation text ≈ 580 GB/year.</p>` },
    { title: "Retry with backoff and idempotency", lang: "python", code: `import random, time

def call_with_retry(fn, *, attempts=5, base=0.5, idem_key=None):
    for i in range(attempts):
        try:
            return fn(idempotency_key=idem_key)
        except (RateLimited, Timeout) as e:
            if i == attempts - 1: raise
            sleep = getattr(e, "retry_after", None) or base * 2 ** i
            time.sleep(sleep + random.uniform(0, sleep / 2))   # jitter` },
  ],
  starter: `<ul><li>Learn the 6-step method and practise it on 3 problems.</li><li>Know load balancing, caching, queues, SQL vs NoSQL, replication.</li><li>Do simple capacity estimates.</li></ul>`,
  enterprise: `<ul><li>Multi-region active-active vs active-passive with clear RTO/RPO.</li><li>Event-driven architectures with schemas, contracts and replay.</li><li>API management, versioning and deprecation policies.</li><li>Platform SLOs and error budgets.</li><li>Chaos testing and game days.</li></ul>`,
  architecture: `<p>Every choice has a cost: caching adds staleness, queues add latency and complexity, sharding complicates queries, multi-region adds cost and consistency problems. State the trade-off out loud in interviews. Make the slow, expensive model tier the focus of capacity planning in AI systems.</p>`,
  pitfalls: ["Drawing boxes before clarifying requirements.", "No numbers: designing without estimates.", "Stateful services that cannot scale out.", "Retries without backoff or idempotency (causing storms or duplicates).", "Ignoring rate limits of the model provider.", "Never discussing failure modes."],
  handsOn: ["Design (on paper, 45 min) a document-processing system for 1M PDFs/month.", "Load-test your API with k6 or Locust and find the bottleneck.", "Add a queue and workers to make ingestion async."],
  cheatsheet: [["Method", "clarify → estimate → design → deep dive → trade-offs → wrap up"], ["Scale out", "stateless + load balancer + autoscaling"], ["Decouple", "queues + DLQ"], ["Speed", "cache with TTL, CDN"], ["Data", "replicate for reads, shard for size"], ["CAP", "partition → choose C or A"], ["Resilience", "timeouts, backoff+jitter, circuit breaker, idempotency"], ["LLM tier", "stream, async, cache, quotas, multi-deployment"]],
  quiz: [
    { q: "First step in a system design interview?", options: ["Draw the database schema", "Clarify requirements and constraints", "Pick a cloud", "Write code"], answer: 1, why: "Requirements drive every later choice." },
    { q: "Why make services stateless?", options: ["Cheaper licences", "So any instance can handle any request and you can scale horizontally", "Faster CPUs", "Security only"], answer: 1, why: "State in shared stores enables scaling out." },
    { q: "What protects against duplicate charges when retrying a payment API call?", options: ["Caching", "Idempotency keys", "Sharding", "CDN"], answer: 1, why: "Same key → same single effect." },
    { q: "A dependency keeps timing out and dragging down your service. Pattern?", options: ["Circuit breaker", "Sharding", "CDN", "Replication"], answer: 0, why: "Fail fast and let the dependency recover." },
    { q: "Best way to stream LLM tokens to a browser?", options: ["Polling every second", "Server-Sent Events or WebSockets", "Email", "Batch API"], answer: 1, why: "Streaming protocols push tokens as they arrive." },
    { q: "Under CAP, during a network partition you must choose between...", options: ["Cost and speed", "Consistency and availability", "SQL and NoSQL", "Latency and throughput"], answer: 1, why: "That is the theorem's trade-off." },
  ],
  interview: [
    { q: "Design a GenAI customer-support assistant for 1 million users.", level: "senior",
      answer: `<p><b>Clarify:</b> channels, languages, actions allowed (read order status? refunds?), latency target, escalation to humans, compliance. <b>Estimate:</b> ~45 messages/s peak, tokens per message, TPM needed, storage growth. <b>Design:</b> clients stream via SSE through CDN/WAF/API gateway with auth and per-user rate limits → stateless chat service (autoscaled) → orchestrator with RAG over help-centre content and tools for order lookup → AI gateway routing to multiple model deployments/regions with semantic cache → conversation store (NoSQL) and Redis for sessions. Async queue for post-chat summaries and analytics. Human handoff integrated with the contact-centre platform. <b>Deep dive:</b> model capacity and fallback, retrieval quality, guardrails and injection, cost per conversation. <b>Failure modes:</b> model outage → fallback model or canned answers + handoff; rate limits → queue/priority; bad answers → eval, feedback, kill switch.</p>`,
      points: ["Clarify scope and actions", "Capacity estimate incl. tokens", "Streaming, stateless, autoscaled", "RAG + tools with guardrails", "Gateway, multi-deployment, cache", "Human handoff", "Failure modes and cost"],
      expect: "The structured method, numbers, and the AI-specific bottleneck (model tier) handled explicitly.",
      redflags: ["No estimation", "No fallback when the model is down"] },
    { q: "How do you handle a sudden 10× traffic spike?", level: "mid",
      answer: `<p>Autoscale stateless tiers (with headroom and pre-warming for known events); protect dependencies with rate limits, queues and load shedding; serve from cache where possible; prioritise critical traffic; degrade gracefully (shorter answers, smaller model, disable non-essential features); for the model tier, spill over to additional deployments/regions or provisioned capacity. Monitor and alert, then review capacity plans after.</p>`,
      points: ["Autoscaling + pre-warming", "Rate limiting, queues, load shedding", "Caching", "Prioritisation", "Graceful degradation", "Model capacity spillover"],
      expect: "Protecting the system, not just scaling it." },
    { q: "SQL or NoSQL for storing chat conversations?", level: "starter",
      answer: `<p>Either can work; it depends on access patterns. Conversations are mostly append-and-read-by-user, with flexible message shapes, which suits a document or key-value store (Cosmos DB, DynamoDB) at large scale with partition key = user or conversation ID. If you need rich querying, joins with customer data or strong transactions and scale is moderate, PostgreSQL (with JSONB) is simpler and well understood. Choose by queries, scale and team skills.</p>`,
      points: ["Access patterns first", "NoSQL: scale, flexible schema, partition key", "SQL: queries, joins, transactions", "Team skills"],
      expect: "Reasoned choice from requirements." },
  ],
  refs: [
    { title: "System Design Primer (GitHub)", url: "https://github.com/donnemartin/system-design-primer", type: "guide" },
    { title: "Designing Data-Intensive Applications (Kleppmann)", url: "https://dataintensive.net/", type: "book" },
    { title: "AWS Builders' Library", url: "https://aws.amazon.com/builders-library/", type: "article" },
    { title: "Azure cloud design patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/", type: "docs" },
    { title: "Google SRE book (free)", url: "https://sre.google/sre-book/table-of-contents/", type: "book" },
    { title: "ByteByteGo system design resources", url: "https://bytebytego.com/", type: "course" },
  ],
});
