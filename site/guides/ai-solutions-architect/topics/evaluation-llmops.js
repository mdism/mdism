PB.topic({
  id: "evaluation-llmops",
  title: "Evaluation, observability & LLMOps",
  summary: "How to measure if an AI system is good, keep it good after release, and run it like a product.",
  time: "5 h",
  why: `<p>The difference between a demo and a production system is evaluation and operations. Senior interviewers almost always ask "how would you know it works?" and "what do you monitor?". A clear evaluation story signals real delivery experience.</p>`,
  explain: `<p><b>Evaluation (evals)</b> means testing an AI system against a set of inputs with known good outcomes and scoring it. Because outputs are free text and non-deterministic, you combine several methods:</p>
<ul><li><b>Golden dataset:</b> 50–500 real questions or cases with reference answers, built with domain experts. Your single most valuable asset.</li>
<li><b>Code-based checks:</b> exact match, JSON schema valid, contains citation, regex, length limits.</li>
<li><b>LLM-as-judge:</b> a model grades answers against a rubric (correctness, faithfulness, tone). Fast and scalable; calibrate it against human ratings.</li>
<li><b>Human review:</b> experts rate a sample; the ground truth for calibrating everything else.</li>
<li><b>Online signals:</b> thumbs up/down, edits, escalations, task completion, A/B tests.</li></ul>
<h4>What to measure</h4>
<table><tr><th>Area</th><th>Metrics</th></tr>
<tr><td>Quality</td><td>correctness, faithfulness/groundedness, answer relevance, citation accuracy, task success</td></tr>
<tr><td>Retrieval</td><td>recall@k, precision@k, MRR</td></tr>
<tr><td>Safety</td><td>toxicity, PII leakage, jailbreak success rate, refusal correctness</td></tr>
<tr><td>Operations</td><td>latency p50/p95, time to first token, error rate, rate-limit hits</td></tr>
<tr><td>Cost</td><td>tokens and cost per request / per task / per user</td></tr>
<tr><td>Business</td><td>deflection rate, hours saved, CSAT, adoption</td></tr></table>
<h4>Observability</h4>
<p>Log a <b>trace</b> for every request: input, prompt version, retrieved chunks, each LLM and tool call, tokens, latency, cost, output, feedback. Tools: LangSmith, Arize Phoenix, Langfuse, Weights &amp; Biases Weave, Datadog/New Relic LLM monitoring, all increasingly built on <b>OpenTelemetry</b>.</p>
<h4>LLMOps lifecycle</h4>
<p>Develop → evaluate offline → release behind a flag → monitor online → collect failures → add them to the golden set → improve. Prompts, model versions, retrieval settings and datasets are all versioned. Evals run in CI like unit tests.</p>`,
  analogy: `<p>Evals are the <b>driving test</b> and observability is the <b>dashboard and black box</b>. You do not let someone drive a bus because they did well on one trip (a demo); you test them on a standard route with known hazards (golden set), with an examiner (judge), and once they are driving you watch speed, fuel and incidents (monitoring), and every incident becomes part of the next test.</p>`,
  concepts: [
    { term: "Eval", def: "A repeatable test of an AI system on fixed inputs with scoring." },
    { term: "Golden dataset", def: "Curated inputs with expected outputs used as the reference for evaluation." },
    { term: "LLM-as-judge", def: "Using an LLM with a rubric to score outputs; must be validated against humans." },
    { term: "Faithfulness", def: "Share of claims in the answer supported by the provided context." },
    { term: "Trace / span", def: "A record of one request and each step within it (LLM call, retrieval, tool)." },
    { term: "TTFT", def: "Time to first token: how quickly the user sees output start streaming." },
    { term: "p95 latency", def: "95% of requests are faster than this value; better than averages for user experience." },
    { term: "Drift", def: "Change over time in inputs, data or model behaviour that degrades quality." },
    { term: "Regression test", def: "Re-running evals after a change to catch quality drops." },
    { term: "Guardrails", def: "Input/output checks that block or fix unsafe or invalid content (e.g. Guardrails AI, NeMo Guardrails, Bedrock Guardrails, Azure AI Content Safety)." },
    { term: "Shadow deployment", def: "Running a new version on real traffic without showing its output to users, to compare." },
    { term: "OpenTelemetry", def: "Open standard for traces, metrics and logs, with GenAI semantic conventions." },
  ],
  diagram: { type: "pipeline", title: "The LLMOps loop", steps: [{ t: "Build", s: "prompt, RAG, agent" }, { t: "Offline eval", s: "golden set, judges" }, { t: "Release", s: "flag, canary, A/B" }, { t: "Monitor", s: "traces, cost, feedback", tone: "o" }, { t: "Triage failures", s: "label, root cause" }, { t: "Grow golden set", s: "new test cases" }], loop: "Every production failure becomes a test case." },
  examples: [
    { title: "LLM-as-judge rubric", lang: "text", code: `You are grading an answer from a policy assistant.
Context: <context>{{chunks}}</context>
Question: {{question}}
Answer: {{answer}}

Score each 1-5 and explain briefly:
- faithfulness: every claim is supported by the context
- completeness: covers all parts of the question
- citation: cites the correct document ids
Return JSON: {"faithfulness":n,"completeness":n,"citation":n,"reason":"..."}` },
    { title: "Evals in CI (pytest style)", lang: "python", code: `GOLDEN = load_jsonl("evals/policy_golden.jsonl")     # 200 cases

def test_policy_assistant_quality():
    scores = [judge(case, assistant(case["question"])) for case in GOLDEN]
    faith = mean(s["faithfulness"] for s in scores)
    assert faith >= 4.3, f"faithfulness dropped to {faith:.2f}"
    assert not_found_rate(scores) <= 0.08` },
    { title: "What a dashboard should show", body: `<ul><li>Requests, users, success rate, thumbs-down rate</li><li>p50/p95 latency, TTFT, error and rate-limit rate</li><li>Tokens and cost per request, per use case, per team</li><li>Not-found rate, escalation rate, guardrail blocks</li><li>Weekly sampled human-review score vs judge score</li></ul>` },
  ],
  starter: `<ul><li>Write 30 real test questions with expected answers.</li><li>Score by hand, then with an LLM judge; compare.</li><li>Add tracing with Phoenix or Langfuse (both have free self-hosted options).</li><li>Track latency and token cost per request.</li></ul>`,
  enterprise: `<ul><li>Eval suites per use case owned by the business, run in CI/CD as release gates.</li><li>Central observability platform with OpenTelemetry, PII-safe logging and retention rules.</li><li>Cost attribution by team/use case (tags, API keys or gateway).</li><li>Quality SLOs (e.g. faithfulness ≥ 4.3/5, p95 &lt; 4 s) with alerting.</li><li>Red-team and safety evals before each major release.</li><li>Model upgrade process: run all suites on the new model before switching.</li><li>Audit trail for regulated decisions.</li></ul>`,
  architecture: `<p>Place an <b>AI gateway</b> (e.g. LiteLLM, Kong AI Gateway, Azure API Management, a cloud AI gateway) between apps and models to centralise logging, keys, rate limits, routing, caching and cost tracking. Log enough to debug, but mask PII and respect retention. Judges cost money: sample in production, run full suites in CI. Calibrate judges periodically against humans.</p>`,
  pitfalls: ["Judging quality from a few demo questions.", "Uncalibrated LLM judges that disagree with experts.", "Logging raw prompts with customer PII and no retention policy.", "Only tracking averages, not p95 latency.", "No owner for the golden dataset, so it goes stale.", "Upgrading the model version without re-running evals."],
  handsOn: ["Build a 30-case golden set for your RAG; score it with Ragas or DeepEval.", "Instrument your app with OpenTelemetry/Phoenix and find your slowest step.", "Run a prompt change through evals and decide whether to ship it."],
  cheatsheet: [["Golden set", "50–500 real cases, SME-owned"], ["Methods", "code checks + LLM judge + human sample + online feedback"], ["RAG metrics", "recall@k, faithfulness, relevance"], ["Ops metrics", "p95 latency, TTFT, errors, cost/request"], ["Trace", "prompt version, chunks, tool calls, tokens, cost"], ["Release", "CI eval gate → canary/A-B → monitor"], ["Loop", "every failure → new test case"], ["Gateway", "keys, logging, routing, caching, cost"]],
  quiz: [
    { q: "What is the most valuable evaluation asset?", options: ["A leaderboard score", "A golden dataset of real cases with expected outputs", "A bigger model", "A dashboard"], answer: 1, why: "Real, expert-validated cases are the foundation of all evaluation." },
    { q: "Why calibrate an LLM-as-judge?", options: ["To lower cost", "To confirm its scores agree with human experts", "To make it faster", "It is not needed"], answer: 1, why: "Judges can be biased; compare with human ratings." },
    { q: "Which latency metric best reflects user experience?", options: ["Average", "p95 and time to first token", "Minimum", "Total tokens"], answer: 1, why: "Tail latency and TTFT shape perceived speed." },
    { q: "A model provider releases a new version. You should...", options: ["Switch immediately", "Run your eval suites on it before switching", "Never upgrade", "Increase temperature"], answer: 1, why: "Behaviour changes between versions." },
    { q: "Shadow deployment means...", options: ["Hiding logs", "Running the new version on real traffic without showing users its output", "Deploying at night", "Using a backup region"], answer: 1, why: "Compare safely with real inputs." },
    { q: "What should a trace include?", options: ["Only the final answer", "Inputs, prompt version, retrieved context, tool calls, tokens, latency, cost, output", "Only errors", "Only user ID"], answer: 1, why: "Enough to reproduce and explain any result." },
  ],
  interview: [
    { q: "How do you know your GenAI application is working well?", level: "mid",
      answer: `<p>Define success with the business first (e.g. correct answer with a citation, under 4 seconds, 30% fewer tickets). Offline: a golden set with SMEs, scored with code checks, a calibrated LLM judge and a human sample, run in CI on every change. Online: tracing, user feedback, escalation and not-found rates, latency and cost dashboards, and periodic human review of sampled conversations. Failures feed back into the golden set.</p>`,
      points: ["Business-defined success", "Golden set + multiple scoring methods", "CI release gates", "Online monitoring + feedback", "Continuous improvement loop"],
      expect: "Concrete, layered evaluation tied to business outcomes. Mention of SLOs and ownership signals seniority." },
    { q: "What is LLM-as-judge and what are its risks?", level: "mid",
      answer: `<p>Using an LLM with a rubric to score outputs at scale. Risks: bias toward longer answers or its own style, position bias in comparisons, inconsistency, cost, and blind spots in specialist domains. Mitigate with clear rubrics and examples, structured scores, a different or stronger model than the one being judged, randomising order in pairwise tests, and regular calibration against human experts.</p>`,
      points: ["Rubric-based scoring", "Biases: length, self, position", "Use clear rubric + examples", "Calibrate with humans", "Sample to control cost"],
      expect: "Balanced view: useful but must be validated." },
    { q: "What would you put on an AI operations dashboard?", level: "starter",
      answer: `<p>Usage (requests, active users), quality (thumbs-down rate, not-found rate, sampled judge scores, escalations), performance (p50/p95 latency, TTFT, errors, rate limits), cost (tokens and spend per request and per use case) and safety (guardrail blocks, injection attempts). Each with alert thresholds tied to SLOs.</p>`,
      points: ["Usage", "Quality", "Latency/errors", "Cost", "Safety", "Alerts on SLOs"],
      expect: "Covering quality and cost, not just uptime." },
    { q: "How do you safely roll out a new prompt or model version?", level: "senior",
      answer: `<p>Version it; run the full eval suite and safety tests in CI; compare with the current version on the same set; if better or equal, release to a small percentage (canary) or in shadow mode; watch quality, latency and cost metrics; expand gradually; keep instant rollback via config or feature flag. Log the version on every trace so incidents can be tied to a release.</p>`,
      points: ["Versioning", "CI evals + safety", "Canary/shadow/A-B", "Monitor key metrics", "Feature-flag rollback", "Version in traces"],
      expect: "Treating AI changes with the same rigour as code releases." },
  ],
  refs: [
    { title: "OpenAI: evaluation best practices", url: "https://platform.openai.com/docs/guides/evaluation-best-practices", type: "docs" },
    { title: "Anthropic: define success criteria and build evaluations", url: "https://docs.anthropic.com/en/docs/test-and-evaluate/define-success", type: "docs" },
    { title: "Arize Phoenix (open-source tracing and evals)", url: "https://docs.arize.com/phoenix", type: "docs" },
    { title: "Langfuse docs", url: "https://langfuse.com/docs", type: "docs" },
    { title: "OpenTelemetry semantic conventions for GenAI", url: "https://opentelemetry.io/docs/specs/semconv/gen-ai/", type: "docs" },
    { title: "Judging LLM-as-a-Judge (Zheng et al., 2023)", url: "https://arxiv.org/abs/2306.05685", type: "paper" },
    { title: "DeepEval (open-source LLM evaluation)", url: "https://github.com/confident-ai/deepeval", type: "tool" },
  ],
});
