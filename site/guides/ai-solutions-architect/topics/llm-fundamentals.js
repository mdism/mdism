PB.topic({
  id: "llm-fundamentals",
  title: "AI & LLM fundamentals",
  summary: "What a large language model is, how it turns text into tokens and predictions, and the limits every architect must design around.",
  time: "5 h",
  why: `<p>Every design decision later (context size, cost, latency, hallucination controls, model choice) comes from how LLMs work. Interviewers start here to check you can explain the basics simply and correctly, without hype.</p>`,
  explain: `<p><b>AI</b> is the broad field of making computers do tasks that need human-like judgement. <b>Machine learning (ML)</b> is the part of AI where the computer learns patterns from data instead of following hand-written rules. <b>Deep learning</b> is ML with large neural networks. <b>Generative AI</b> is deep learning that <i>creates</i> new content: text, images, code, audio.</p>
<p>A <b>large language model (LLM)</b> is a neural network trained on a huge amount of text to do one thing: <b>predict the next token</b>. A token is a chunk of text, roughly ¾ of an English word. Give it "The capital of France is" and it predicts " Paris" because that is the most likely continuation it saw during training.</p>
<p>That one skill, done at a very large scale, turns out to cover summarising, translating, answering questions, writing code and reasoning step by step. Modern LLMs are built on the <b>transformer</b> architecture, whose key idea is <b>attention</b>: every token can "look at" every other token in the input to decide what matters.</p>
<h4>How a model is made</h4>
<ol><li><b>Pre-training:</b> learn to predict the next token on trillions of tokens of public text and code. Produces a "base model" that knows a lot but does not follow instructions well.</li>
<li><b>Instruction tuning (SFT):</b> train on examples of instructions and good answers so it behaves like an assistant.</li>
<li><b>Preference tuning (RLHF / DPO):</b> people rank answers; the model is nudged towards helpful, honest, harmless ones.</li></ol>
<h4>How a request works (inference)</h4>
<p>Your prompt is split into tokens, turned into numbers (<b>embeddings</b>), passed through the transformer layers, and the model outputs a probability for every possible next token. One token is picked (controlled by <b>temperature</b> and <b>top-p</b>), appended, and the loop repeats until a stop condition. That is why output streams word by word and why <b>output tokens cost more and take longer</b> than input tokens.</p>
<h4>The limits you design around</h4>
<ul><li><b>Context window:</b> the maximum tokens (prompt + output) the model can see at once. Anything outside it does not exist for the model.</li>
<li><b>Knowledge cutoff:</b> it only knows what was in its training data up to a date. Private or recent data must be supplied in the prompt (that is what RAG does).</li>
<li><b>Hallucination:</b> it produces fluent text that can be wrong, because it predicts plausible text, not verified facts.</li>
<li><b>Non-determinism:</b> the same prompt can give different answers. Plan for it in testing.</li>
<li><b>Stateless:</b> the model remembers nothing between calls. "Memory" is the app resending history.</li></ul>`,
  analogy: `<p>An LLM is like a <b>very well-read intern with no internet and no notebook</b>. They have read most of the public library and can write fluently about almost anything, but: they cannot look anything up unless you hand them the documents (RAG), they forget the conversation the moment you leave the room unless you repeat it (stateless), they only remember books up to the day they started (knowledge cutoff), and when unsure they would rather say something confident than "I don't know" (hallucination). Your job as an architect is to give this intern the right documents, clear instructions, tools and a reviewer.</p>`,
  concepts: [
    { term: "Token", def: "A chunk of text the model reads and writes; about 4 characters or ¾ of an English word. Pricing and limits are in tokens." },
    { term: "Context window", def: "Maximum number of tokens (input + output) a model can handle in one request." },
    { term: "Transformer", def: "Neural-network architecture behind modern LLMs, built on self-attention (Vaswani et al., 2017)." },
    { term: "Attention", def: "Mechanism that lets each token weigh how relevant every other token is when building its meaning." },
    { term: "Embedding", def: "A list of numbers (vector) that represents the meaning of text; similar meanings are close together." },
    { term: "Parameters", def: "The learned weights of a model. More parameters usually means more capability and more compute cost." },
    { term: "Temperature", def: "Randomness of token choice. 0 = most likely token (more repeatable); higher = more creative and varied." },
    { term: "Top-p (nucleus sampling)", def: "Only sample from the smallest set of tokens whose probabilities add up to p." },
    { term: "Hallucination", def: "Confident output that is false or unsupported by the provided sources." },
    { term: "Base vs instruct model", def: "Base: only pre-trained to continue text. Instruct/chat: further tuned to follow instructions." },
    { term: "RLHF / DPO", def: "Ways to align a model with human preferences using ranked answers." },
    { term: "Inference", def: "Running a trained model to get output, as opposed to training it." },
    { term: "Multimodal", def: "A model that accepts or produces more than text, such as images, audio or video." },
    { term: "SLM", def: "Small language model (roughly under 10B parameters): cheaper, faster, can run on-device or on-prem." },
    { term: "Reasoning model", def: "A model that spends extra 'thinking' tokens before answering, trading latency and cost for accuracy on hard problems." },
  ],
  diagrams: [
    { type: "pipeline", title: "What happens on one LLM call", steps: [
      { t: "Prompt", s: "system + user + context" }, { t: "Tokenizer", s: "text → token IDs" }, { t: "Embeddings", s: "IDs → vectors" },
      { t: "Transformer layers", s: "attention + feed-forward" }, { t: "Next-token probabilities", s: "temperature / top-p" }, { t: "Output token", s: "append and repeat" } ],
      loop: "Repeat until a stop token or max_tokens. Each loop = one output token, which is why output is slower and pricier.",
      caption: "Everything the model 'knows' for this request must fit in the context window." },
    { type: "layers", title: "AI family tree", layers: [
      { t: "Artificial intelligence", items: ["rules", "search", "planning", "ML"] },
      { t: "Machine learning", items: ["regression", "trees", "clustering", "neural nets"] },
      { t: "Deep learning", items: ["CNNs", "RNNs", "transformers"] },
      { t: "Generative AI", items: ["LLMs", "diffusion (images)", "speech", "multimodal"], tone: "o" } ] },
  ],
  examples: [
    { title: "Your first API call (Python, provider-agnostic shape)", body: `<p>Most LLM APIs follow the same shape: a model name, a list of messages, and generation settings. The response includes token usage, which is what you pay for.</p>`,
      lang: "python", code: `from anthropic import Anthropic   # or: from openai import OpenAI

client = Anthropic()  # reads ANTHROPIC_API_KEY from the environment
resp = client.messages.create(
    model="claude-sonnet-4-5",        # pick per task: small/fast vs large/smart
    max_tokens=300,                    # cap output length (and cost)
    temperature=0,                     # repeatable answers for business tasks
    system="You are a concise assistant for a bank's IT team.",
    messages=[{"role": "user", "content": "Explain a context window in 2 lines."}],
)
print(resp.content[0].text)
print(resp.usage)   # input_tokens / output_tokens -> cost` },
    { title: "Counting tokens before you send", body: `<p>Estimate cost and check you fit the context window. Rule of thumb: 1,000 tokens ≈ 750 English words ≈ 1.5 pages. Code, non-English text and numbers use more tokens per word.</p>`,
      lang: "python", code: `import tiktoken                      # OpenAI tokenizer; other vendors have their own
enc = tiktoken.get_encoding("cl100k_base")
text = open("policy.txt").read()
n = len(enc.encode(text))
print(n, "tokens")                   # e.g. 18,400 tokens for a 25-page policy` },
    { title: "Choosing a model, in one table", body: `<table><tr><th>Need</th><th>Pick</th></tr>
<tr><td>Classification, extraction, routing at high volume</td><td>Small / fast model, temperature 0</td></tr>
<tr><td>Customer-facing chat over documents</td><td>Mid-size model + RAG</td></tr>
<tr><td>Complex reasoning, code, multi-step agents</td><td>Frontier or reasoning model</td></tr>
<tr><td>Data cannot leave the network</td><td>Open-weight model self-hosted (e.g. Llama, Mistral, Qwen) or a cloud model in your region with private networking</td></tr></table>` },
  ],
  starter: `<ul><li>Explain token, context window, temperature, hallucination and embedding in one sentence each.</li>
<li>Call one hosted model API; read the usage numbers.</li>
<li>Know the main model families: OpenAI GPT, Anthropic Claude, Google Gemini, Meta Llama, Mistral, and that open-weight models can be self-hosted.</li>
<li>Know that LLMs are stateless and that chat history is resent each turn.</li></ul>`,
  enterprise: `<ul><li><b>Model portfolio, not one model:</b> route easy tasks to small models and hard ones to large models through a gateway.</li>
<li><b>Hosting choice:</b> public API vs cloud-hosted (Bedrock, Azure OpenAI, Vertex) for data residency, private networking and enterprise contracts vs self-hosted open weights for full control.</li>
<li><b>Data handling:</b> confirm the provider does not train on your data, where data is processed, retention period, and zero-data-retention options.</li>
<li><b>Model lifecycle:</b> versions get deprecated; pin versions, keep an evaluation suite so you can upgrade safely.</li>
<li><b>Capacity:</b> rate limits (tokens per minute), provisioned throughput, regional quotas, fallback models.</li></ul>`,
  architecture: `<ul><li><b>Capability vs cost vs latency</b> is the core trade-off. Bigger models are smarter but slower and pricier; measure on your own tasks rather than trusting leaderboards.</li>
<li><b>Long context is not free:</b> more tokens means more cost and latency, and models can miss facts in the middle of very long prompts. Retrieval of the right 5 chunks often beats stuffing 500 pages.</li>
<li><b>Determinism:</b> use temperature 0 and structured outputs for business processes; keep higher temperature for creative tasks.</li>
<li><b>Design for wrong answers:</b> grounding (RAG), citations, validation, human review for high-impact actions.</li></ul>`,
  pitfalls: [
    "Treating the LLM as a database of facts instead of a reasoning engine over supplied data.",
    "Ignoring output tokens when estimating cost and latency.",
    "Assuming a bigger context window removes the need for retrieval.",
    "Choosing a model from a leaderboard without testing it on your own data.",
    "Saying LLMs 'understand' or 'know' in an interview without qualifying what that means.",
  ],
  handsOn: [
    "Send the same prompt 5 times at temperature 0 and at 1.0; note the differences.",
    "Tokenize one page in English and the same page in Hindi; compare token counts.",
    "Ask a model about an event after its cutoff; then paste a news article and ask again. Explain the difference.",
  ],
  cheatsheet: [
    ["1,000 tokens", "≈ 750 English words ≈ 1.5 pages"], ["Context window", "input + output must fit"],
    ["Temperature 0", "repeatable; use for extraction, classification"], ["Output tokens", "slower and usually 3–5× the price of input"],
    ["Hallucination fix", "ground with RAG, cite sources, validate, human review"], ["Stateless", "app resends history; memory is your design"],
    ["Transformer", "self-attention over all tokens"], ["Pick a model by", "quality on your evals, cost, latency, data rules"],
  ],
  quiz: [
    { q: "What does an LLM fundamentally do?", options: ["Looks up answers in a database", "Predicts the next token based on the previous tokens", "Runs a search engine query", "Executes rules written by engineers"], answer: 1, why: "LLMs are trained to predict the next token; everything else emerges from that." },
    { q: "Roughly how many English words are 1,000 tokens?", options: ["100", "250", "750", "3,000"], answer: 2, why: "About ¾ of a word per token, so ~750 words." },
    { q: "Why can't a model answer about your company's internal policy out of the box?", options: ["Temperature is too high", "The policy was not in its training data and is not in the prompt", "The model is too small", "Tokens are too expensive"], answer: 1, why: "The model only knows its training data and what you put in the context window." },
    { q: "Which setting makes output most repeatable?", options: ["Temperature 0", "Temperature 1.5", "Top-p 1.0", "A bigger context window"], answer: 0, why: "Temperature 0 always picks the most likely token (still not 100% deterministic on every platform)." },
    { q: "What is the key mechanism of the transformer architecture?", options: ["Convolution", "Self-attention", "Decision trees", "Recurrence"], answer: 1, why: "Self-attention lets each token weigh all other tokens." },
    { q: "Why does a long answer take longer than reading a long prompt?", options: ["Input is cached", "Output is generated one token at a time", "Output tokens are larger", "The network is slower for output"], answer: 1, why: "Prompt tokens are processed in parallel; output is generated sequentially, token by token." },
    { q: "A customer needs data to stay in their own data centre. Best starting option?", options: ["Public consumer chatbot", "Self-hosted open-weight model", "Any API with HTTPS", "Bigger context window"], answer: 1, why: "Open-weight models can run on infrastructure the customer controls." },
  ],
  interview: [
    { q: "Explain how a large language model works to a non-technical executive.", level: "starter",
      answer: `<p>"An LLM has read a huge amount of text and learned the patterns of language. When you ask it something, it writes the answer one word-piece at a time, each time picking the most likely next piece given everything so far. That makes it excellent at writing, summarising and reasoning over information you give it. But it is predicting plausible text, not looking up facts, so for business use we give it our own documents to work from, ask it to cite them, and put checks around it."</p>`,
      points: ["Learns patterns from lots of text", "Generates one token at a time (prediction)", "Great at language tasks", "Can be confidently wrong", "We ground it in our data and add controls"],
      expect: "Clarity without jargon, an honest mention of limits, and a link to business value and control. They are testing whether you can talk to stakeholders.",
      redflags: ["Saying it 'thinks' or 'knows' like a human", "Drowning the exec in terms like attention heads"] },
    { q: "What is a context window and how does it affect your design?", level: "starter",
      answer: `<p>The context window is the maximum number of tokens the model can process in one request: system prompt, history, retrieved documents and the answer together. It drives design in three ways: what must be <b>retrieved and trimmed</b> rather than sent whole; <b>conversation memory</b> strategy (summarise or window old turns); and <b>cost and latency</b>, since every token is billed and processed. Even with very large windows, retrieval of relevant chunks usually gives better accuracy and lower cost than sending everything.</p>`,
      points: ["Input + output limit", "Drives chunking and retrieval", "Memory/summarisation of history", "Cost and latency scale with tokens", "'Lost in the middle' effect"],
      expect: "You connect a model limit to concrete architecture choices, not just define it.",
      followups: ["How would you handle a 300-page contract?", "How do you manage chat history for long sessions?"] },
    { q: "Why do LLMs hallucinate and how do you reduce it in production?", level: "mid",
      answer: `<p>They are trained to produce plausible continuations, not verified facts, and they have no built-in sense of "I don't have that information". Reduce it with: <b>grounding</b> (RAG with good retrieval), instructing the model to answer only from sources and say "not found", <b>citations</b> you can check, <b>structured outputs</b> with validation, low temperature, <b>LLM-as-judge or rule checks</b> for faithfulness, and <b>human review</b> for high-impact outputs. Measure the hallucination rate with an evaluation set; do not just hope.</p>`,
      points: ["Root cause: next-token prediction", "Grounding with RAG", "Allow 'I don't know'", "Citations + validation", "Evaluation to measure faithfulness", "Human in the loop for risk"],
      expect: "A layered, measurable approach. Senior candidates mention evaluation metrics (faithfulness, groundedness) and risk-based human review." },
    { q: "How do you choose between a large frontier model and a small model for a use case?", level: "senior",
      answer: `<p>Start from the task and its constraints. Build a small evaluation set from real examples, then test 2–3 candidate models on <b>quality, latency, cost per request and data constraints</b>. Use the smallest model that meets the quality bar. Often the answer is <b>both</b>: a router sends simple, high-volume work (classification, extraction) to a small model and complex reasoning to a large one, with fallback. Also weigh hosting: data residency, private networking, vendor lock-in, rate limits and model deprecation schedules.</p>`,
      points: ["Evaluate on own data", "Quality bar first, then cheapest model that meets it", "Latency and cost per request", "Routing/cascading", "Hosting, residency, lock-in", "Version pinning and upgrades"],
      expect: "Evidence-driven selection and cost awareness. They want to hear 'I measured', not 'I always use model X'.",
      redflags: ["Choosing by brand or leaderboard only"] },
    { q: "What is the difference between pre-training, fine-tuning and RLHF?", level: "mid",
      answer: `<p><b>Pre-training</b> teaches general language and knowledge by predicting the next token over massive data; it is extremely expensive and done by model providers. <b>Fine-tuning</b> (supervised) continues training on a smaller labelled set to teach a format, style or task. <b>RLHF</b> (or DPO) aligns the model with human preferences using ranked answers, making it more helpful and safer. As a solutions architect you almost never pre-train; you sometimes fine-tune; you rely on the provider's alignment.</p>`,
      points: ["Pre-training = general knowledge, huge cost", "Fine-tuning = specialise behaviour", "RLHF/DPO = preference alignment", "Architects mostly prompt, retrieve, sometimes fine-tune"],
      expect: "Correct sequencing and a practical view of what a customer would actually do." },
  ],
  refs: [
    { title: "Attention Is All You Need (Vaswani et al., 2017)", url: "https://arxiv.org/abs/1706.03762", type: "paper", note: "The original transformer paper." },
    { title: "The Illustrated Transformer (Jay Alammar)", url: "https://jalammar.github.io/illustrated-transformer/", type: "article", note: "Best visual explanation of attention." },
    { title: "Intro to Large Language Models (Andrej Karpathy, 1 h)", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g", type: "video" },
    { title: "Generative AI for Everyone (DeepLearning.AI)", url: "https://www.deeplearning.ai/courses/generative-ai-for-everyone/", type: "course" },
    { title: "Anthropic: models overview", url: "https://docs.anthropic.com/en/docs/about-claude/models/overview", type: "docs" },
    { title: "OpenAI tokenizer (try it)", url: "https://platform.openai.com/tokenizer", type: "tool" },
    { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course/chapter1/1", type: "course" },
  ],
});
