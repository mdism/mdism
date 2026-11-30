PB.topic({
  id: "fine-tuning",
  title: "Fine-tuning (LoRA, QLoRA, PEFT)",
  summary: "Training an existing model further on your examples to change its behaviour, and knowing when not to.",
  time: "5 h",
  why: `<p>Customers often ask "should we train our own model?". The architect's job is to answer honestly: usually not first. You must know when fine-tuning pays off, what it costs, how parameter-efficient methods work, and how to evaluate and serve tuned models.</p>`,
  explain: `<p><b>Fine-tuning</b> continues training a pre-trained model on a smaller, task-specific dataset of examples (input → ideal output). It changes the model's <b>weights</b>, so the behaviour is baked in and does not need long prompts.</p>
<h4>Kinds of fine-tuning</h4>
<ul><li><b>Full fine-tuning:</b> update every weight. Best quality ceiling, but needs lots of GPU memory and produces a full copy of the model.</li>
<li><b>PEFT (parameter-efficient fine-tuning):</b> freeze the base model and train a tiny number of extra weights.</li>
<li><b>LoRA:</b> the most popular PEFT method. Adds small low-rank matrices to attention layers; trains well under 1% of the parameters. The result is a small <b>adapter</b> file (MBs) you load on top of the base model.</li>
<li><b>QLoRA:</b> LoRA on a base model quantised to 4-bit, so a 7–13B model can be tuned on one consumer or cloud GPU.</li>
<li><b>Preference tuning (DPO, RLHF):</b> train on pairs of better/worse answers to shift style or safety.</li>
<li><b>Distillation:</b> use a big model's outputs to train a small model to do one task almost as well, much cheaper.</li></ul>
<h4>What it is good for</h4>
<p>Consistent output format, tone or brand voice; domain-specific classification or extraction; teaching a small model to match a large one on a narrow task (cost and latency); following complex instructions without very long prompts. It is <b>not</b> a good way to add facts that change: use RAG for that.</p>
<h4>The workflow</h4>
<ol><li>Define the task and success metric, and get a baseline with prompting/RAG.</li><li>Collect and clean 500–10,000 high-quality examples (quality beats quantity).</li><li>Split train/validation/test.</li><li>Train (hosted fine-tuning API, or Hugging Face TRL + PEFT on GPUs).</li><li>Evaluate against the baseline on the test set, and check for regressions on general ability and safety.</li><li>Deploy (hosted endpoint or self-served with adapters) and monitor.</li></ol>`,
  analogy: `<p>Prompting is <b>giving instructions to a new hire each morning</b>. RAG is <b>handing them the right files</b>. Fine-tuning is <b>sending them on a training course</b>: it takes time and money, but afterwards they do that job your way without being told. LoRA is a <b>short specialist course</b> rather than a new degree: cheap, quick and you can swap courses (adapters) for different jobs.</p>`,
  concepts: [
    { term: "Fine-tuning", def: "Further training of a pre-trained model on task-specific examples, changing its weights." },
    { term: "PEFT", def: "Parameter-efficient fine-tuning: train a small number of added weights while the base stays frozen." },
    { term: "LoRA", def: "Low-Rank Adaptation: adds small trainable matrices to layers; produces a lightweight adapter." },
    { term: "QLoRA", def: "LoRA on a 4-bit quantised base model to cut GPU memory needs." },
    { term: "Adapter", def: "The small set of trained weights produced by LoRA, loaded on top of a base model." },
    { term: "Quantisation", def: "Storing weights in fewer bits (8-bit, 4-bit) to reduce memory and speed up inference." },
    { term: "SFT", def: "Supervised fine-tuning on input/output pairs." },
    { term: "DPO", def: "Direct Preference Optimization: tune on preferred vs rejected answers without a separate reward model." },
    { term: "Distillation", def: "Training a smaller 'student' model to imitate a larger 'teacher' model." },
    { term: "Catastrophic forgetting", def: "A tuned model losing general abilities it had before." },
    { term: "Overfitting", def: "Model memorises training examples and performs worse on new data." },
    { term: "Epoch", def: "One full pass over the training dataset." },
  ],
  diagram: { type: "compare", title: "Prompting vs RAG vs fine-tuning", cols: [
    { t: "Prompting", items: ["Minutes to change", "No training cost", "Long prompts cost per call", "First step, always"] },
    { t: "RAG", items: ["Adds knowledge", "Fresh data, citations", "Access control", "Retrieval infra to run"] },
    { t: "Fine-tuning", tone: "o", items: ["Changes behaviour/format", "Needs quality data", "Training + eval cost", "Cheaper inference with smaller model", "Re-tune when base changes"] } ],
    caption: "Rule of thumb: prompt → RAG → fine-tune, and combine where needed." },
  examples: [
    { title: "LoRA with Hugging Face PEFT + TRL (sketch)", lang: "python", code: `from datasets import load_dataset
from peft import LoraConfig
from trl import SFTTrainer, SFTConfig

ds = load_dataset("json", data_files={"train": "train.jsonl", "eval": "eval.jsonl"})
peft_cfg = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
                      target_modules=["q_proj", "v_proj"], task_type="CAUSAL_LM")
trainer = SFTTrainer(
    model="meta-llama/Llama-3.1-8B-Instruct",
    train_dataset=ds["train"], eval_dataset=ds["eval"],
    peft_config=peft_cfg,
    args=SFTConfig(output_dir="out", num_train_epochs=2, learning_rate=2e-4,
                   per_device_train_batch_size=4, gradient_accumulation_steps=4))
trainer.train()
trainer.save_model("adapter-ticket-classifier")   # a few MB` },
    { title: "Training data format (chat JSONL)", lang: "json", code: `{"messages": [
  {"role": "system", "content": "Classify the ticket. Reply with one label."},
  {"role": "user", "content": "I was charged twice for October."},
  {"role": "assistant", "content": "BILLING"}]}` },
    { title: "Decision example", body: `<p><b>Case:</b> an insurer classifies 2 million claim emails a month into 40 categories. A large model with a long prompt hits 93% accuracy but costs too much and is slow. <b>Approach:</b> use the large model plus human review to label 8,000 examples, LoRA-tune an 8B open model, evaluate: 94% accuracy at a fraction of the cost and 5× lower latency, served on the customer's own GPUs. That is a good fine-tuning case: narrow, high volume, stable labels.</p>` },
  ],
  starter: `<ul><li>Know the difference between full fine-tuning, LoRA and QLoRA.</li><li>Run a hosted fine-tune (OpenAI, Bedrock, Azure AI Foundry, Vertex) or a LoRA in Colab.</li><li>Always compare against a prompt/RAG baseline.</li><li>Keep a held-out test set.</li></ul>`,
  enterprise: `<ul><li><b>Data pipeline:</b> collection, PII scrubbing, labelling with review, dataset versioning (DVC, lakeFS).</li>
<li><b>Training platform:</b> SageMaker, Azure ML, Vertex AI or Kubernetes with GPU nodes; experiment tracking (MLflow, W&amp;B).</li>
<li><b>Model registry and approval</b> with model cards, evaluation reports and sign-off.</li>
<li><b>Serving:</b> vLLM / TGI with multiple LoRA adapters on one base model; autoscaling; A/B or shadow rollout.</li>
<li><b>Re-tuning plan</b> when the base model is upgraded or data drifts.</li>
<li><b>Licensing:</b> check the base model licence and the provider's terms for tuned models.</li></ul>`,
  architecture: `<p>Fine-tuning moves cost from <b>every call</b> (long prompts, big models) to <b>one-off training plus maintenance</b>. It pays off at high volume and stable tasks. It adds lifecycle work: data, retraining, evaluation, serving. Hosted fine-tuning is simplest but ties you to a vendor; open-weight + LoRA gives control and portability. Multi-adapter serving lets one GPU pool serve many tasks.</p>`,
  pitfalls: ["Fine-tuning to add facts that change (use RAG).", "Too little or low-quality data; garbage in, garbage out.", "No baseline, so you cannot prove the tuned model is better.", "Testing on training data (overfitting goes unnoticed).", "Forgetting safety and general-ability regression tests.", "Ignoring the ongoing cost of re-tuning and serving."],
  handsOn: ["LoRA-tune a small model (e.g. 1–3B) on 500 labelled examples in Colab; compare with few-shot prompting.", "Serve the adapter with vLLM and measure latency.", "Write a one-page decision record: should this use case fine-tune?"],
  cheatsheet: [["Use FT for", "format, tone, narrow tasks, smaller/cheaper model"], ["Not for", "changing facts (RAG)"], ["LoRA", "train <1% params; adapter is MBs"], ["QLoRA", "4-bit base, 1 GPU for 7–13B"], ["Data", "500–10k high-quality examples"], ["Always", "baseline + held-out test + regression"], ["Serving", "vLLM/TGI, multi-adapter"], ["Distillation", "big teacher → small student"]],
  quiz: [
    { q: "Which is the best reason to fine-tune?", options: ["To add last week's product prices", "To get a consistent output format on a high-volume narrow task", "To add citations", "To enforce document permissions"], answer: 1, why: "Fine-tuning changes behaviour; RAG handles changing facts, citations and permissions." },
    { q: "What does LoRA train?", options: ["All weights", "Small low-rank matrices added to the model", "Only the tokenizer", "The embedding database"], answer: 1, why: "LoRA freezes the base and trains small added matrices." },
    { q: "QLoRA mainly reduces...", options: ["Training data needed", "GPU memory by quantising the base model to 4-bit", "Inference cost to zero", "Evaluation effort"], answer: 1, why: "The 4-bit base model makes tuning fit on one GPU." },
    { q: "Catastrophic forgetting means...", options: ["Deleting the training data", "The model loses general abilities after tuning", "The adapter file is lost", "Prompts are forgotten"], answer: 1, why: "Narrow tuning can degrade other capabilities; test for it." },
    { q: "What should you have before starting fine-tuning?", options: ["A GPU cluster", "A baseline result from prompting/RAG and a held-out test set", "A bigger context window", "A vector DB"], answer: 1, why: "Without a baseline and test set you cannot show improvement." },
    { q: "Distillation is...", options: ["Removing PII", "Training a small model to imitate a large one", "Compressing prompts", "Filtering documents"], answer: 1, why: "Student learns from teacher outputs." },
  ],
  interview: [
    { q: "A client wants to 'train ChatGPT on our documents'. How do you respond?", level: "mid",
      answer: `<p>First understand the goal: usually it is "answer questions using our documents". That is a <b>RAG</b> problem: documents change, answers need citations and permission control, and fine-tuning does not reliably teach facts. I would propose a RAG pilot on a subset with an evaluation set. Fine-tuning becomes relevant later if we need a specific format or tone, or to cut cost by moving to a smaller model at volume.</p>`,
      points: ["Clarify the real goal", "Facts → RAG", "Fine-tuning is poor at knowledge", "Pilot + evaluation", "When FT would come in"],
      expect: "Steering the customer to the right solution politely, with reasons. Classic presales test.",
      redflags: ["Agreeing to fine-tune without asking why"] },
    { q: "Explain LoRA and why it is popular.", level: "mid",
      answer: `<p>LoRA freezes the original weights and learns small low-rank update matrices for chosen layers. Because only a tiny fraction of parameters train, it needs far less GPU memory and time, produces small adapter files, avoids storing full model copies, and lets one base model serve many tasks by swapping adapters. QLoRA adds 4-bit quantisation of the base so even larger models tune on a single GPU. Quality is often close to full fine-tuning for narrow tasks.</p>`,
      points: ["Frozen base + low-rank updates", "Small memory and storage", "Adapters are swappable", "QLoRA = 4-bit base", "Near full-FT quality for many tasks"],
      expect: "Correct mechanism and the operational benefits." },
    { q: "How do you evaluate whether a fine-tuned model is ready for production?", level: "senior",
      answer: `<p>Compare against the baseline on a held-out test set that reflects real traffic, using task metrics (accuracy, F1, exact match, or LLM-judge scores) and per-segment breakdowns. Check regressions: general instruction following, safety/red-team prompts, bias across groups. Measure latency, throughput and cost per request. Run a shadow or A/B rollout with monitoring and a rollback plan. Document it in a model card with data sources, limits and approvals.</p>`,
      points: ["Held-out, representative test set", "Baseline comparison", "Segment analysis", "Safety + regression tests", "Cost/latency", "Shadow/A-B + rollback", "Model card + approval"],
      expect: "A governed release process, not just a single accuracy number." },
    { q: "How would you serve 10 different fine-tuned variants cost-effectively?", level: "senior",
      answer: `<p>Use LoRA adapters on one shared base model and a serving engine that supports multi-adapter batching (vLLM, TGI, LoRAX, or managed options like Bedrock custom models or Azure serverless fine-tuned deployments). Route requests to the right adapter by header. Autoscale the GPU pool on queue depth, use quantisation where quality allows, and monitor per-adapter quality and usage so unused variants can be retired.</p>`,
      points: ["Shared base + adapters", "Multi-adapter serving engine", "Routing by tenant/task", "Autoscaling GPUs", "Quantisation", "Per-variant monitoring"],
      expect: "Infrastructure awareness and cost efficiency." },
  ],
  refs: [
    { title: "LoRA: Low-Rank Adaptation of Large Language Models (Hu et al., 2021)", url: "https://arxiv.org/abs/2106.09685", type: "paper" },
    { title: "QLoRA: Efficient Finetuning of Quantized LLMs (Dettmers et al., 2023)", url: "https://arxiv.org/abs/2305.14314", type: "paper" },
    { title: "Hugging Face PEFT docs", url: "https://huggingface.co/docs/peft/index", type: "docs" },
    { title: "Hugging Face TRL (SFT, DPO)", url: "https://huggingface.co/docs/trl/index", type: "docs" },
    { title: "OpenAI fine-tuning guide", url: "https://platform.openai.com/docs/guides/fine-tuning", type: "docs" },
    { title: "Finetuning Large Language Models (DeepLearning.AI)", url: "https://www.deeplearning.ai/short-courses/finetuning-large-language-models/", type: "course" },
    { title: "vLLM documentation", url: "https://docs.vllm.ai/", type: "docs" },
  ],
});
