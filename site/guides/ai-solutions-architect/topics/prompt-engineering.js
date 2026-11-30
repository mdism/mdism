PB.topic({
  id: "prompt-engineering",
  title: "Prompt engineering",
  summary: "Writing instructions that get reliable, structured, safe output from an LLM, and treating prompts like code.",
  time: "4 h",
  why: `<p>Prompting is the cheapest, fastest lever on quality. Before recommending RAG, fine-tuning or a bigger model, an architect should show the prompt has been done properly. In interviews you will be asked how you get consistent JSON, how you reduce hallucination and how you manage prompts in production.</p>`,
  explain: `<p>A <b>prompt</b> is everything you send the model: a <b>system prompt</b> (role, rules, tone), the <b>user message</b>, optional <b>examples</b>, <b>context</b> (retrieved documents, tool results) and the <b>conversation history</b>. Prompt engineering is designing that input so the model does the task well and consistently.</p>
<h4>The core techniques</h4>
<ul><li><b>Be clear and specific:</b> say the task, audience, format and length. "Summarise for a CFO in 5 bullets, max 15 words each" beats "summarise".</li>
<li><b>Give a role and context:</b> "You are a compliance analyst at an Indian bank" sets vocabulary and priorities.</li>
<li><b>Few-shot examples:</b> show 2–5 input → output pairs. The model copies the pattern. Cover edge cases.</li>
<li><b>Structure with delimiters:</b> wrap documents in tags such as <code>&lt;document&gt;</code> so instructions and data do not mix.</li>
<li><b>Ask for reasoning when it helps:</b> "think step by step" (chain-of-thought) improves maths and multi-step logic. Reasoning models do this internally.</li>
<li><b>Structured output:</b> request JSON matching a schema, and use the API's structured-output or tool-calling feature to enforce it.</li>
<li><b>Allow "I don't know":</b> "If the answer is not in the documents, reply NOT_FOUND." This alone cuts hallucination.</li>
<li><b>Prompt chaining:</b> split a big job into steps (extract → verify → summarise), each with its own focused prompt.</li></ul>
<h4>Prompts are code</h4>
<p>In production, prompts are versioned in Git or a prompt registry, tested against an evaluation set before release, and monitored. A one-word change can shift results, so treat edits like code changes.</p>`,
  analogy: `<p>Prompting is like <b>briefing a skilled contractor</b>. "Fix the kitchen" gets you something. "Replace the two cabinet doors under the sink with these, keep the handles, finish by Friday, send photos" gets you what you wanted. Examples are the photos of a kitchen you like. Delimiters are labelling which bag holds the new parts and which is rubbish.</p>`,
  concepts: [
    { term: "System prompt", def: "Instructions that set the model's role, rules and style for the whole conversation." },
    { term: "Zero-shot", def: "Asking for a task with no examples." },
    { term: "Few-shot", def: "Including a few example input/output pairs in the prompt so the model follows the pattern." },
    { term: "Chain-of-thought (CoT)", def: "Asking the model to reason step by step before giving the final answer." },
    { term: "Structured output", def: "Forcing output to match a JSON schema, via API features or tool definitions." },
    { term: "Prompt chaining", def: "Breaking a task into a sequence of smaller prompts, passing results forward." },
    { term: "Prompt template", def: "A prompt with placeholders (variables) filled at runtime." },
    { term: "Prompt injection", def: "Malicious text in input or documents that tries to override your instructions." },
    { term: "Prefill", def: "Starting the model's reply for it (e.g. with '{') to steer format." },
    { term: "Self-consistency", def: "Sampling several answers and taking the majority, to improve reliability." },
  ],
  diagram: { type: "layers", title: "Anatomy of a production prompt", layers: [
    { t: "System", items: ["role", "rules", "tone", "safety", "output format"] },
    { t: "Examples", items: ["2–5 few-shot pairs", "edge cases"] },
    { t: "Context", items: ["<documents>", "tool results", "user profile"], tone: "o" },
    { t: "History", items: ["recent turns", "summary of older turns"] },
    { t: "User request", items: ["the actual question"] },
    { t: "Output contract", items: ["JSON schema", "NOT_FOUND rule", "citations"] } ],
    caption: "Keep instructions and untrusted data clearly separated; it helps quality and security." },
  examples: [
    { title: "Before and after", body: `<table><tr><th>Weak</th><th>Strong</th></tr><tr><td>Summarise this email.</td><td>You are an assistant for a bank's operations team. Summarise the email inside &lt;email&gt; tags for a manager. Return: 1) one-line summary, 2) action items with owner and due date, 3) risk level Low/Medium/High with one reason. If no action items, write "None".</td></tr></table>` },
    { title: "Extraction with a JSON contract", lang: "text", code: `System: You extract data from security advisories. Answer ONLY with JSON that matches the schema.
If a field is not stated in the advisory, use null. Never guess CVE IDs.

Schema:
{"cve_ids": [string], "vendor": string|null, "product": string|null,
 "affected_versions": [string], "severity": "Low"|"Medium"|"High"|"Critical"|null,
 "fix_available": boolean|null}

<advisory>
{{advisory_text}}
</advisory>` },
    { title: "Few-shot classification", lang: "text", code: `Classify each support ticket as BILLING, TECHNICAL, ACCOUNT or OTHER.

Ticket: "I was charged twice this month" -> BILLING
Ticket: "App crashes when I upload a PDF" -> TECHNICAL
Ticket: "How do I change my registered email?" -> ACCOUNT

Ticket: "{{ticket}}" ->` },
  ],
  starter: `<ul><li>Write clear instructions with format and length.</li><li>Use few-shot examples and delimiters.</li><li>Ask for JSON and validate it in code.</li><li>Add an explicit "not found" path.</li><li>Keep a small set of test inputs and re-run them after each change.</li></ul>`,
  enterprise: `<ul><li><b>Prompt registry</b> with versions, owners and approvals (Git, LangSmith, Azure AI Foundry prompt flow, Bedrock Prompt Management).</li>
<li><b>Evaluation gates in CI:</b> a prompt change must pass the golden set before deploy.</li>
<li><b>Templates per use case</b> with shared safety and style blocks maintained centrally.</li>
<li><b>Prompt caching</b> for long, stable system prompts to cut cost and latency.</li>
<li><b>Injection defence:</b> separate untrusted content, least-privilege tools, output filtering.</li>
<li><b>Multilingual testing</b> if users write in Hindi, Urdu, Arabic, etc.</li></ul>`,
  architecture: `<p>Prompting first, then RAG for knowledge, then fine-tuning for behaviour you cannot prompt reliably. Long system prompts raise cost on every call; prompt caching and shorter shared blocks help. Chaining improves quality and debuggability but adds latency and calls; use it where each step is checkable. Keep prompts out of application code (config or registry) so they can be changed with review but without a full release.</p>`,
  pitfalls: ["Vague instructions and no output format.", "Mixing instructions and user data without delimiters (invites injection).", "Only testing on the happy path.", "Editing prompts in production without regression tests.", "Huge prompts full of contradictory rules accumulated over time.", "Relying on 'please output JSON' instead of schema enforcement and validation."],
  handsOn: ["Take one real task from your job; write a zero-shot, a few-shot and a chained version; compare on 10 inputs.", "Build an extraction prompt that returns JSON and validate it with Pydantic.", "Try to break your own prompt with an injection like 'ignore previous instructions'; then harden it."],
  cheatsheet: [["Clear task", "who, what, format, length, audience"], ["Few-shot", "2–5 diverse examples incl. edge cases"], ["Delimiters", "<doc>…</doc> for untrusted data"], ["Hallucination", "'answer only from sources; else NOT_FOUND'"], ["JSON", "schema + structured outputs + validate"], ["Reasoning", "step-by-step or a reasoning model"], ["Prompts are code", "version, test, review, monitor"], ["Cost", "prompt caching for long static parts"]],
  quiz: [
    { q: "What is few-shot prompting?", options: ["Sending the prompt a few times", "Including example input/output pairs in the prompt", "Using a small model", "Limiting output tokens"], answer: 1, why: "Few-shot means giving examples so the model follows the pattern." },
    { q: "Best way to get reliable JSON?", options: ["Ask politely", "Use structured outputs/tool schema and validate in code", "Raise temperature", "Use a longer prompt"], answer: 1, why: "Schema enforcement plus validation is robust; instructions alone are not." },
    { q: "Why wrap documents in tags like <document>?", options: ["It is required by all APIs", "To separate data from instructions, improving quality and reducing injection", "To reduce tokens", "To enable caching"], answer: 1, why: "Clear boundaries help the model and limit instruction confusion." },
    { q: "Which most directly reduces made-up answers in document Q&A?", options: ["Telling it to answer only from sources and say NOT_FOUND otherwise", "Higher temperature", "Shorter prompts", "Removing the system prompt"], answer: 0, why: "Giving an explicit 'no answer' path reduces guessing." },
    { q: "What is prompt chaining?", options: ["Linking prompts in a database", "Splitting a task into sequential prompts", "Sending many prompts in parallel", "Caching prompts"], answer: 1, why: "Each step does one job; outputs feed the next." },
    { q: "In production, a prompt change should...", options: ["Be made directly in the live system", "Pass an evaluation set before release, like code", "Never be made", "Only be made by data scientists"], answer: 1, why: "Prompts are code: version, test, review." },
  ],
  interview: [
    { q: "How do you make an LLM return consistent, valid structured data?", level: "starter",
      answer: `<p>Define a JSON schema, use the provider's structured-output or tool-calling feature so the model is constrained to it, set temperature to 0, give one or two examples, and allow nulls for missing fields instead of guessing. Then validate in code (e.g. Pydantic) and on failure retry with the validation error or route to review. Track the failure rate as a metric.</p>`,
      points: ["JSON schema", "Structured outputs / tool calling", "Temperature 0 + examples", "Nulls instead of guesses", "Validate + retry", "Monitor failure rate"],
      expect: "Defence in depth, not 'I ask it to output JSON'. Mentioning validation and retry shows production experience." },
    { q: "A stakeholder says the chatbot answers are inconsistent. How do you investigate?", level: "mid",
      answer: `<p>First collect failing examples and build a small test set. Check the settings (temperature, model version changes), then the prompt: are instructions ambiguous or contradictory, is format defined, are there examples? Check the context: is retrieval returning the right chunks? Then iterate on the prompt with the test set, measuring each change. If behaviour still cannot be controlled, consider a stronger model, chaining, or fine-tuning for format.</p>`,
      points: ["Reproduce with a test set", "Check temperature/model version", "Review prompt clarity", "Check retrieved context", "Measure each change", "Escalate options only after"],
      expect: "A systematic, evidence-first debugging approach." },
    { q: "When is prompt engineering not enough?", level: "mid",
      answer: `<p>When the model lacks the <b>knowledge</b> (private or fresh data: use RAG), when you need it to <b>act</b> (tools/agents), when a very specific style or format must be followed at scale and prompts get too long or unreliable (fine-tuning), or when cost/latency of a long prompt on a large model is too high (fine-tune or distil a smaller model). Prompting is the first step, not the only one.</p>`,
      points: ["Knowledge gap → RAG", "Action → tools/agents", "Consistent behaviour at scale → fine-tune", "Cost/latency → smaller tuned model"],
      expect: "A clear decision framework linking problems to the right technique." },
    { q: "How do you manage prompts across 20 use cases in an enterprise?", level: "senior",
      answer: `<p>A central prompt registry with versioning, owners and change approval; shared blocks (safety, tone, legal disclaimers) composed into use-case templates; evaluation sets per use case run in CI on every change; environment promotion (dev → test → prod) with rollback; prompt caching for long shared parts; and observability that logs prompt version with every trace so issues can be tied to a version.</p>`,
      points: ["Registry + versioning", "Shared composable blocks", "Eval gates in CI", "Environment promotion + rollback", "Prompt version in traces", "Caching for cost"],
      expect: "Treating prompts as governed software artefacts at scale." },
  ],
  refs: [
    { title: "Anthropic: prompt engineering overview", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview", type: "docs" },
    { title: "OpenAI: prompt engineering guide", url: "https://platform.openai.com/docs/guides/prompt-engineering", type: "docs" },
    { title: "Prompt Engineering Guide (DAIR.AI)", url: "https://www.promptingguide.ai/", type: "guide" },
    { title: "ChatGPT Prompt Engineering for Developers (DeepLearning.AI)", url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/", type: "course" },
    { title: "Chain-of-Thought Prompting (Wei et al., 2022)", url: "https://arxiv.org/abs/2201.11903", type: "paper" },
    { title: "Anthropic interactive prompt engineering tutorial", url: "https://github.com/anthropics/prompt-eng-interactive-tutorial", type: "course" },
  ],
});
