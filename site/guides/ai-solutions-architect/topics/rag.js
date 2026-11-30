PB.topic({
  id: "rag",
  title: "Retrieval-augmented generation (RAG)",
  summary: "Giving an LLM your own, current documents at question time so it answers from them, with citations.",
  time: "8 h",
  why: `<p>RAG is the most common enterprise GenAI pattern: policy assistants, support bots, contract Q&amp;A, engineering knowledge bases. Expect at least one design question on it. Your own production RAG work over complex PDFs is a strong story; this topic gives you the vocabulary to tell it like an architect.</p>`,
  explain: `<p>An LLM does not know your private or recent documents. <b>RAG</b> fixes that in two phases:</p>
<h4>1. Indexing (offline, ahead of time)</h4>
<ol><li><b>Ingest</b> documents (PDF, Word, HTML, SharePoint, Confluence, tickets).</li>
<li><b>Parse</b> them into clean text, keeping tables, headings and page numbers (tools: Docling, Unstructured, Azure Document Intelligence, Amazon Textract).</li>
<li><b>Chunk</b> text into pieces of a few hundred tokens, ideally along headings or sections, with some overlap.</li>
<li><b>Embed</b> each chunk: turn it into a vector that captures its meaning.</li>
<li><b>Store</b> vectors plus text and metadata (source, page, date, access group) in a vector database or search index.</li></ol>
<h4>2. Retrieval and generation (online, per question)</h4>
<ol><li>Embed the user question.</li><li><b>Retrieve</b> the most similar chunks (vector search, often combined with keyword search = <b>hybrid</b>).</li>
<li><b>Re-rank</b> the candidates with a cross-encoder for precision.</li><li><b>Augment</b> the prompt with the top chunks.</li>
<li><b>Generate</b> an answer that cites the chunks; say "not found" if they do not contain it.</li></ol>
<p>Most RAG failures are <b>retrieval</b> failures (wrong or missing chunks), not model failures. So you evaluate retrieval and generation separately.</p>
<h4>Advanced patterns</h4>
<ul><li><b>Query rewriting / multi-query:</b> rephrase vague questions or split compound ones.</li>
<li><b>HyDE:</b> generate a hypothetical answer, embed that, search with it.</li>
<li><b>Parent-child chunks:</b> search small chunks, return the larger parent section for context.</li>
<li><b>Metadata filtering:</b> restrict by product, region, date, or user permissions before ranking.</li>
<li><b>GraphRAG:</b> build a knowledge graph of entities and relations for multi-hop questions.</li>
<li><b>Agentic RAG:</b> an agent decides when and where to search, and iterates.</li></ul>`,
  analogy: `<p>RAG is an <b>open-book exam</b>. The student (LLM) is smart but cannot memorise your company's 10,000 pages. A librarian (retriever) quickly finds the 5 most relevant pages and puts them on the desk. The student writes the answer from those pages and notes the page numbers. If the librarian brings the wrong pages, even a brilliant student fails, which is why retrieval quality matters most.</p>`,
  concepts: [
    { term: "Chunking", def: "Splitting documents into smaller pieces for embedding and retrieval." },
    { term: "Chunk overlap", def: "Repeating some text between neighbouring chunks so sentences are not cut off from context." },
    { term: "Embedding model", def: "Model that converts text into vectors (e.g. OpenAI text-embedding-3, Cohere Embed, BGE, E5)." },
    { term: "Vector similarity", def: "Measure of closeness between vectors, usually cosine similarity or dot product." },
    { term: "Hybrid search", def: "Combining keyword search (BM25) with vector search, often merged with reciprocal rank fusion." },
    { term: "Re-ranker", def: "A model that scores question–chunk pairs precisely to reorder the top candidates." },
    { term: "Top-k", def: "How many chunks are retrieved for each question." },
    { term: "Grounding", def: "Making the answer depend only on provided sources." },
    { term: "Faithfulness / groundedness", def: "Evaluation metric: is every claim in the answer supported by the retrieved context?" },
    { term: "Context recall / precision", def: "Did retrieval find all the needed chunks (recall), and how many retrieved chunks were relevant (precision)?" },
    { term: "GraphRAG", def: "RAG over a knowledge graph of entities and relations, good for multi-hop and global questions." },
    { term: "Document-level security", def: "Filtering retrieved chunks to what the asking user is allowed to see." },
  ],
  diagrams: [
    { type: "pipeline", title: "Indexing (offline)", steps: [{ t: "Sources", s: "PDF, SharePoint, wiki" }, { t: "Parse", s: "text, tables, pages" }, { t: "Chunk", s: "by section, overlap" }, { t: "Embed", s: "vector per chunk" }, { t: "Index", s: "vector DB + metadata + ACL" }], loop: "Re-index on document change (incremental), not full rebuilds." },
    { type: "pipeline", title: "Query (online)", steps: [{ t: "Question", s: "+ user identity" }, { t: "Rewrite", s: "optional" }, { t: "Hybrid retrieve", s: "vector + keyword, filters" }, { t: "Re-rank", s: "top 50 → top 5" }, { t: "Generate", s: "answer + citations", tone: "o" }, { t: "Guard + log", s: "checks, trace, feedback" }] },
  ],
  examples: [
    { title: "Minimal RAG in Python (concept)", lang: "python", code: `# 1) Index
chunks = split_by_heading(parse_pdf("hr-policy.pdf"), max_tokens=500, overlap=50)
vectors = embed([c.text for c in chunks])                 # embedding model
store.upsert([{ "id": c.id, "vector": v, "text": c.text,
                "source": c.source, "page": c.page, "acl": c.groups }
              for c, v in zip(chunks, vectors)])

# 2) Ask
def answer(question, user):
    q = embed([question])[0]
    hits = store.search(q, top_k=30, filter={"acl": {"$in": user.groups}})
    hits = rerank(question, hits)[:5]
    context = "\\n\\n".join(f"<doc id='{h.id}' page='{h.page}'>{h.text}</doc>" for h in hits)
    prompt = (f"Answer ONLY from the documents. Cite doc ids. "
              f"If not found, say NOT_FOUND.\\n{context}\\n\\nQuestion: {question}")
    return llm(prompt, temperature=0)` },
    { title: "Chunking choices", body: `<table><tr><th>Strategy</th><th>Good for</th><th>Watch out</th></tr>
<tr><td>Fixed size (e.g. 500 tokens, 10% overlap)</td><td>Quick start, uniform text</td><td>Cuts tables and sections mid-way</td></tr>
<tr><td>Structure-aware (headings, sections)</td><td>Policies, manuals, contracts</td><td>Needs good parsing</td></tr>
<tr><td>Semantic (split where meaning changes)</td><td>Long narrative text</td><td>Slower, uneven sizes</td></tr>
<tr><td>Table-aware (table as one chunk + summary)</td><td>Spec sheets, financial reports</td><td>Large tables may need splitting by row group with header repeated</td></tr></table>` },
    { title: "Case: multi-page tables in technical PDFs", body: `<p>Problem: answers were wrong when a table spanned pages. Fix: use a layout-aware parser (e.g. Docling) to rebuild tables across page breaks, store each table as Markdown with its caption and repeat headers per chunk, add a short LLM-written summary for retrieval, and keep page numbers for citations. Evaluate with questions that specifically target table cells.</p>` },
  ],
  starter: `<ul><li>Build a RAG with a framework (LangChain or LlamaIndex) and a local vector store (Chroma, FAISS, pgvector).</li><li>Tune chunk size and top-k on 20 real questions.</li><li>Add citations and a NOT_FOUND rule.</li><li>Measure answer correctness by hand on a small set.</li></ul>`,
  enterprise: `<ul><li><b>Connectors and sync:</b> SharePoint, Confluence, S3, databases with incremental updates and deletes.</li>
<li><b>Security trimming:</b> carry document ACLs into metadata and filter by the user's groups (Entra ID / IAM) at query time.</li>
<li><b>Hybrid search + re-ranking</b> on a managed index (Azure AI Search, OpenSearch, Elastic, Vertex AI Search, Pinecone, pgvector at smaller scale).</li>
<li><b>Evaluation pipeline:</b> golden questions, retrieval metrics (recall@k, MRR), generation metrics (faithfulness, answer relevance), regression on every change.</li>
<li><b>Freshness and lineage:</b> show document date, version and source link; expire stale content.</li>
<li><b>PII handling:</b> redact or classify before indexing; log access.</li>
<li><b>Scale and cost:</b> embedding cost at ingestion, index size, caching of frequent questions, smaller model for simple queries.</li></ul>`,
  architecture: `<ul><li><b>RAG vs long context:</b> long context is simpler for a few documents; RAG wins on cost, latency, freshness and access control for large or changing corpora.</li>
<li><b>RAG vs fine-tuning:</b> RAG for knowledge (facts change, need citations); fine-tuning for behaviour (format, tone, domain style). Often combined.</li>
<li><b>Where to put the index:</b> reuse existing search (Elastic/OpenSearch with vectors) or Postgres pgvector before adding a new database, unless scale demands it.</li>
<li><b>Latency budget:</b> embed (~50 ms) + search (~50–200 ms) + re-rank (~100–300 ms) + LLM (1–10 s). Streaming hides most of the LLM time.</li></ul>`,
  pitfalls: ["Poor PDF parsing (tables and columns scrambled) and then blaming the model.", "One chunk size for every document type.", "No evaluation set, so changes are judged by gut feel.", "Ignoring permissions: users can retrieve documents they should not see.", "Top-k too high: the answer drowns in noise and cost grows.", "No 'not found' path, so the model invents answers when retrieval misses.", "Never re-indexing deleted or updated documents."],
  handsOn: ["Index 20 PDFs with two chunking strategies; compare recall on 20 questions.", "Add BM25 + vector hybrid search and a re-ranker; measure the change.", "Score faithfulness with Ragas or an LLM judge.", "Add a metadata filter that hides documents from a 'guest' user."],
  cheatsheet: [["Pipeline", "parse → chunk → embed → index | retrieve → re-rank → generate"], ["Start values", "chunk 300–800 tokens, overlap 10–15%, top-k 20–50 → re-rank → 3–8"], ["Most failures", "retrieval, not generation"], ["Hybrid search", "BM25 + vectors catches IDs, codes, names"], ["Metrics", "recall@k, MRR, faithfulness, answer relevance"], ["Security", "ACL in metadata, filter by user groups"], ["RAG vs FT", "knowledge vs behaviour"], ["Must-have", "citations + NOT_FOUND"]],
  quiz: [
    { q: "What problem does RAG mainly solve?", options: ["Slow models", "The model lacks private or recent knowledge", "High training cost", "Tokenization errors"], answer: 1, why: "RAG supplies relevant knowledge at query time." },
    { q: "Users ask about part number 'XJ-4410-B' and vector search misses it. Best fix?", options: ["Bigger LLM", "Add keyword (BM25) search as hybrid", "Raise temperature", "Smaller chunks only"], answer: 1, why: "Exact identifiers are matched well by keyword search; hybrid search combines both." },
    { q: "What does a re-ranker do?", options: ["Re-trains the embedding model", "Scores retrieved chunks against the question to improve ordering", "Sorts by date", "Compresses the prompt"], answer: 1, why: "Cross-encoder re-rankers give more precise relevance on a small candidate set." },
    { q: "Faithfulness measures...", options: ["Speed", "Whether answer claims are supported by retrieved context", "User satisfaction", "Number of citations"], answer: 1, why: "It checks grounding of the answer in the context." },
    { q: "How do you stop a user retrieving HR documents they are not allowed to see?", options: ["Tell the LLM not to reveal them", "Filter retrieval by document ACL metadata using the user's identity", "Use a separate model", "Lower top-k"], answer: 1, why: "Security must be enforced in retrieval, not left to the model." },
    { q: "When is RAG a better choice than fine-tuning?", options: ["To change writing style", "When facts change often and answers need citations", "To make the model smaller", "To reduce output length"], answer: 1, why: "RAG handles changing knowledge and provides sources." },
    { q: "A RAG system gives wrong answers. What do you check first?", options: ["The temperature", "Whether the right chunks were retrieved", "The UI", "The GPU"], answer: 1, why: "Separate retrieval from generation; most issues are retrieval." },
  ],
  interview: [
    { q: "Design a RAG system for employees to ask questions over 50,000 internal policy documents.", level: "senior",
      answer: `<p><b>Clarify:</b> users and volume, document sources and formats, update frequency, languages, permissions, latency target, accuracy expectations, compliance (PII, residency).</p>
<p><b>Ingestion:</b> connectors to SharePoint/Confluence with incremental sync; layout-aware parsing; structure-aware chunking; metadata (source, owner, date, version, ACL groups); embeddings; hybrid index (e.g. Azure AI Search or OpenSearch).</p>
<p><b>Query:</b> authenticate via SSO; optional query rewriting; hybrid retrieval with ACL filter; re-rank to top 5; generate with instructions to cite and say not found; stream the answer; show sources with links and dates.</p>
<p><b>Quality and ops:</b> golden set of ~200 questions with owners; retrieval and faithfulness metrics in CI; tracing; user feedback; dashboards for cost, latency, not-found rate.</p>
<p><b>Security:</b> private endpoints, encryption, prompt-injection defences, audit logs. <b>Cost:</b> cache frequent questions, small model for simple queries, tune top-k.</p>`,
      points: ["Clarifying questions first", "Ingestion with incremental sync and metadata", "Hybrid search + re-rank", "Permission filtering", "Citations and not-found", "Evaluation + observability", "Security and cost controls"],
      expect: "Structured end-to-end design with NFRs, security trimming and evaluation. Senior candidates drive the conversation with trade-offs and numbers.",
      redflags: ["Jumping to a vector DB brand without requirements", "No mention of permissions or evaluation"],
      followups: ["How do you handle tables and scanned PDFs?", "How would you support Hindi and English?", "What changes at 10× the users?"] },
    { q: "RAG or fine-tuning: how do you decide?", level: "mid",
      answer: `<p>RAG when the need is <b>knowledge</b>: facts that change, must be cited, or are permission-controlled. Fine-tuning when the need is <b>behaviour</b>: a consistent format, tone or domain-specific task the base model does poorly even with good prompts, or when you want a smaller, cheaper model to match a bigger one on a narrow task. Many systems combine them: a fine-tuned model that is good at using retrieved context. Start with prompting + RAG because it is cheaper and easier to update.</p>`,
      points: ["Knowledge → RAG", "Behaviour/format → fine-tune", "Freshness, citations, ACL favour RAG", "Cost/latency can favour tuned small model", "Combine; start simple"],
      expect: "A crisp rule with examples and a cost/maintenance view." },
    { q: "Your RAG answers are often incomplete. How do you improve it?", level: "mid",
      answer: `<p>Measure first: build a question set with the expected source chunks and check <b>context recall</b>. If recall is low: improve parsing, chunk by structure, add overlap or parent-child retrieval, add hybrid search, tune top-k, use query rewriting or multi-query. If recall is fine but answers are incomplete: re-rank, increase chunks passed to the model, improve the prompt to synthesise across sources, or use a stronger model. Re-measure after each change.</p>`,
      points: ["Separate retrieval vs generation", "Context recall metric", "Parsing/chunking fixes", "Hybrid + query rewriting", "Prompt/model fixes", "Iterate with measurement"],
      expect: "Diagnostic thinking backed by metrics." },
    { q: "How do you evaluate a RAG system?", level: "mid",
      answer: `<p>Two layers. <b>Retrieval:</b> recall@k, precision@k, MRR against labelled relevant chunks. <b>Generation:</b> faithfulness (claims supported by context), answer relevance, correctness vs a reference answer, citation accuracy. Use a golden set built with domain experts, LLM-as-judge for scale (calibrated against human ratings), and tools like Ragas, TruLens, DeepEval or Arize Phoenix. Run it in CI and monitor production with sampling and user feedback.</p>`,
      points: ["Retrieval metrics", "Generation metrics", "Golden set from SMEs", "LLM-as-judge, calibrated", "CI regression + production monitoring"],
      expect: "Concrete metrics and a repeatable process." },
    { q: "What is hybrid search and why use it?", level: "starter",
      answer: `<p>Hybrid search runs keyword search (BM25) and vector search together and merges the results, often with reciprocal rank fusion. Vectors capture meaning ("annual leave" ≈ "vacation"), keywords catch exact terms such as product codes, error numbers and names. Together they give better recall than either alone, especially in technical and enterprise content.</p>`,
      points: ["BM25 + vectors", "Merge with RRF", "Meaning vs exact terms", "Better recall on IDs and jargon"],
      expect: "Understanding why pure vector search is not enough." },
  ],
  refs: [
    { title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP (Lewis et al., 2020)", url: "https://arxiv.org/abs/2005.11401", type: "paper" },
    { title: "Azure: RAG solution design and evaluation guide", url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide", type: "docs" },
    { title: "AWS: What is RAG?", url: "https://aws.amazon.com/what-is/retrieval-augmented-generation/", type: "docs" },
    { title: "LlamaIndex documentation", url: "https://docs.llamaindex.ai/", type: "docs" },
    { title: "Ragas: RAG evaluation", url: "https://docs.ragas.io/", type: "docs" },
    { title: "Microsoft GraphRAG", url: "https://microsoft.github.io/graphrag/", type: "docs" },
    { title: "Docling (document parsing)", url: "https://github.com/docling-project/docling", type: "tool" },
    { title: "Building and Evaluating Advanced RAG (DeepLearning.AI)", url: "https://www.deeplearning.ai/short-courses/building-evaluating-advanced-rag/", type: "course" },
  ],
});
