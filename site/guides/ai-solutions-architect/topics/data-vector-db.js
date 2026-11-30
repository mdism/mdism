PB.topic({
  id: "data-vector-db",
  title: "Data & vector databases",
  summary: "Data foundations for AI: embeddings, vector indexes, choosing a vector store, and the pipelines and governance that keep AI data trustworthy.",
  time: "5 h",
  why: `<p>"AI is only as good as the data" is a cliché because it is true. Architects choose where vectors live, how data flows in and stays fresh, and how quality and access are governed. Expect questions on vector DB choice and data pipelines.</p>`,
  explain: `<h4>Embeddings and vectors</h4>
<p>An <b>embedding model</b> turns text (or images) into a <b>vector</b>, a list of numbers, typically 384 to 3,072 dimensions. Texts with similar meaning get vectors that are close. <b>Similarity</b> is measured with cosine similarity, dot product or Euclidean distance.</p>
<h4>Vector indexes</h4>
<p>Comparing a query with millions of vectors one by one is slow, so databases use <b>approximate nearest neighbour (ANN)</b> indexes:</p>
<ul><li><b>HNSW:</b> a graph you navigate quickly toward similar vectors; fast and accurate, uses more memory. Most common.</li>
<li><b>IVF:</b> clusters vectors and only searches the nearest clusters; less memory.</li>
<li><b>Quantisation</b> (PQ, scalar, binary): compress vectors to save memory, small accuracy loss.</li></ul>
<p>"Approximate" means you trade a little recall for big speed gains; tune parameters (ef, nprobe) to balance.</p>
<h4>Where to store vectors</h4>
<table><tr><th>Type</th><th>Examples</th><th>Good when</th></tr>
<tr><td>Extension to your DB</td><td>PostgreSQL pgvector, Azure SQL / Cosmos DB vectors, MongoDB Atlas</td><td>You already run it; up to tens of millions of vectors; want joins and transactions</td></tr>
<tr><td>Search engine with vectors</td><td>Azure AI Search, OpenSearch, Elasticsearch, Vertex AI Search</td><td>Need hybrid keyword + vector, filters, enterprise search features</td></tr>
<tr><td>Dedicated vector DB</td><td>Pinecone, Weaviate, Qdrant, Milvus, Chroma (dev)</td><td>Very large scale, high QPS, specialised features</td></tr>
<tr><td>Library</td><td>FAISS</td><td>Embedded, offline or research use</td></tr></table>
<h4>Data pipelines for AI</h4>
<p>Sources → ingestion (batch or change data capture) → cleaning and parsing → enrichment (metadata, classification, PII detection) → chunking and embedding → index. Plus <b>freshness</b> (incremental updates and deletes), <b>lineage</b> (where did this chunk come from), and <b>quality checks</b> (empty pages, duplicates, OCR errors).</p>
<h4>Data architecture vocabulary</h4>
<p><b>Data lake</b> (raw files in object storage), <b>data warehouse</b> (structured analytics), <b>lakehouse</b> (both, e.g. Databricks, Fabric, Delta/Iceberg tables), <b>ETL/ELT</b>, <b>streaming</b> (Kafka, Event Hubs, Kinesis), <b>data catalogue and governance</b> (Unity Catalog, Purview, Glue), <b>knowledge graph</b> (Neo4j, Neptune).</p>`,
  analogy: `<p>Embeddings place every piece of text on a <b>giant map of meaning</b>: "invoice overdue" and "payment late" are neighbours, "holiday policy" is in another district. A vector index is the <b>map's postcode system</b>: instead of checking every house, you jump to the right neighbourhood and look around. A dedicated vector DB is a specialist courier; pgvector is your existing postal service that also learned to deliver by postcode.</p>`,
  concepts: [
    { term: "Vector", def: "An ordered list of numbers; here, the numeric representation of meaning." },
    { term: "Dimensions", def: "Length of the embedding vector (e.g. 768, 1536, 3072)." },
    { term: "Cosine similarity", def: "Similarity based on the angle between vectors; 1 = same direction." },
    { term: "ANN", def: "Approximate nearest neighbour search: fast search that may miss a few true neighbours." },
    { term: "HNSW", def: "Hierarchical Navigable Small World graph index; fast, high-recall ANN." },
    { term: "IVF", def: "Inverted file index: partitions vectors into clusters to limit search." },
    { term: "Quantisation (vectors)", def: "Compressing vectors to fewer bits to save memory and cost." },
    { term: "pgvector", def: "PostgreSQL extension adding vector types and similarity search." },
    { term: "Metadata filtering", def: "Restricting vector search by fields like department, date or ACL." },
    { term: "Lakehouse", def: "Architecture combining data lake storage with warehouse-style tables and governance." },
    { term: "CDC", def: "Change data capture: streaming database changes to downstream systems." },
    { term: "Data lineage", def: "Tracking where data came from and how it changed." },
    { term: "Embedding drift", def: "Changing the embedding model makes old and new vectors incompatible; requires re-embedding." },
  ],
  diagram: { type: "pipeline", title: "Data pipeline for RAG", steps: [{ t: "Sources", s: "SharePoint, DBs, S3, tickets" }, { t: "Ingest", s: "batch / CDC, incremental" }, { t: "Clean + parse", s: "OCR, tables, dedupe" }, { t: "Enrich", s: "metadata, PII flag, ACL" }, { t: "Chunk + embed", s: "versioned model" }, { t: "Index", s: "vector + keyword", tone: "o" }, { t: "Monitor", s: "freshness, quality, lineage" }] },
  examples: [
    { title: "pgvector in PostgreSQL", lang: "sql", code: `CREATE EXTENSION IF NOT EXISTS vector;
CREATE TABLE chunks (
  id bigserial PRIMARY KEY,
  doc_id text, page int, dept text, acl text[],
  content text,
  embedding vector(1536)
);
CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);

-- top 5 similar chunks the user may see, from HR only
SELECT id, doc_id, page, content
FROM chunks
WHERE dept = 'HR' AND acl && ARRAY['grp-employees']
ORDER BY embedding <=> $1      -- cosine distance to the query vector
LIMIT 5;` },
    { title: "Sizing a vector store", body: `<p>2 million chunks × 1,536 dimensions × 4 bytes (float32) ≈ <b>12.3 GB</b> of raw vectors, plus index overhead (HNSW often 1.5–2×) and text/metadata. Options: smaller embedding dimensions, quantisation (int8 ≈ 4× smaller), or a store with disk-based indexes. Always test recall after compression.</p>` },
  ],
  starter: `<ul><li>Embed 1,000 chunks and search with FAISS or Chroma.</li><li>Use pgvector with metadata filters.</li><li>Understand cosine similarity and HNSW at a high level.</li></ul>`,
  enterprise: `<ul><li>Choose the store from existing estate first (Postgres, Elastic, AI Search) unless scale demands specialised DBs.</li><li>Incremental ingestion with deletes and ACL sync; re-embedding plan when the embedding model changes (dual index, backfill, switch).</li><li>Data governance: classification, PII handling, retention, lineage in a catalogue (Purview, Unity Catalog).</li><li>Multi-tenant isolation: separate indexes or strict tenant filters.</li><li>Backup, replication and DR for indexes; capacity and cost monitoring.</li><li>Data contracts with source owners so changes do not silently break AI.</li></ul>`,
  architecture: `<p>Simplicity first: if you already run PostgreSQL and have under ~10–50 million vectors, pgvector keeps data, permissions and joins together. Need hybrid search and enterprise connectors: AI Search / OpenSearch / Elastic. Need billions of vectors or very high QPS: dedicated vector DBs. The embedding model is a long-term commitment; changing it means re-embedding everything, so version vectors with the model name.</p>`,
  pitfalls: ["Adding a new vector database when the existing Postgres or search engine would do.", "Not storing which embedding model produced each vector.", "Mixing vectors from different embedding models in one index.", "No delete/update handling, so the index serves outdated content.", "Ignoring metadata needed for filtering and citations.", "Assuming ANN search is exact."],
  handsOn: ["Load the same 50k chunks into pgvector and Qdrant/Chroma; compare latency and recall.", "Implement incremental sync that handles deleted documents.", "Quantise vectors and measure the recall drop."],
  cheatsheet: [["Embedding", "text → vector of meaning"], ["Similarity", "cosine, dot, Euclidean"], ["Index", "HNSW (fast, memory), IVF (lighter)"], ["Stores", "pgvector · AI Search/OpenSearch · Pinecone/Qdrant/Milvus"], ["Size", "N × dims × 4 bytes (+ index)"], ["Freshness", "incremental + deletes + ACL sync"], ["Changing embed model", "re-embed everything"], ["Governance", "lineage, PII, retention, catalogue"]],
  quiz: [
    { q: "What does HNSW provide?", options: ["Exact search only", "Fast approximate nearest-neighbour search via a graph", "Compression of text", "Keyword search"], answer: 1, why: "HNSW is a graph-based ANN index." },
    { q: "You switch to a new embedding model. You must...", options: ["Do nothing", "Re-embed the corpus (old vectors are incompatible)", "Only re-embed queries", "Lower top-k"], answer: 1, why: "Vectors from different models live in different spaces." },
    { q: "Raw size of 1M vectors × 1,024 dims in float32?", options: ["~4 MB", "~4 GB", "~40 GB", "~400 GB"], answer: 1, why: "1M × 1,024 × 4 bytes ≈ 4.1 GB." },
    { q: "Already running PostgreSQL with 5M chunks. Sensible vector option?", options: ["New dedicated vector DB cluster", "pgvector", "Spreadsheets", "Redis only"], answer: 1, why: "Use what you run when scale fits." },
    { q: "Metadata filtering is needed for...", options: ["Faster embeddings", "Restricting results by department, date or permissions", "Training", "Tokenisation"], answer: 1, why: "Filters enforce scope and security." },
  ],
  interview: [
    { q: "How do you choose a vector database?", level: "mid",
      answer: `<p>Requirements first: number of vectors and growth, query rate and latency, need for hybrid keyword search, filtering and ACLs, multi-tenancy, update frequency, operations skills, cloud and compliance constraints, cost. Then prefer what the organisation already runs (pgvector, Elastic/OpenSearch, Azure AI Search, Cosmos DB, MongoDB) if it meets those; choose a dedicated vector DB (Pinecone, Qdrant, Weaviate, Milvus) for very large scale, high QPS or specific features. Benchmark recall and latency on your own data before deciding.</p>`,
      points: ["Scale, QPS, latency", "Hybrid search + filters + ACL", "Ops skills and existing estate", "Compliance and cost", "Benchmark on own data"],
      expect: "Requirement-driven choice, not brand loyalty." },
    { q: "What are embeddings and how does semantic search work?", level: "starter",
      answer: `<p>Embeddings are vectors produced by a model so that texts with similar meaning are close together. For semantic search, documents are chunked and embedded ahead of time and stored in an index; a query is embedded the same way, and the index returns the chunks with the highest similarity (e.g. cosine), using ANN algorithms like HNSW for speed. It finds matches even with different wording, which keyword search misses.</p>`,
      points: ["Meaning as vectors", "Same model for docs and queries", "Similarity metric", "ANN index", "Beats keyword on paraphrases"],
      expect: "Clear explanation with the right terms." },
    { q: "How do you keep a RAG index fresh and consistent with source systems?", level: "senior",
      answer: `<p>Event-driven or scheduled incremental sync using change feeds (SharePoint delta queries, CDC, S3 events); content hashes to skip unchanged documents; handle updates by replacing all chunks of a document and deletes by tombstoning; sync ACL changes separately and often; store document version and timestamps; monitor lag, failed parses and index size; periodic full reconciliation to catch drift; and a re-embedding playbook (build a new index in parallel, backfill, compare evals, switch an alias).</p>`,
      points: ["Change feeds/CDC", "Hashing", "Update and delete handling", "ACL sync", "Versions and timestamps", "Monitoring + reconciliation", "Blue/green re-indexing"],
      expect: "Operational depth that only comes from running RAG in production." },
  ],
  refs: [
    { title: "pgvector", url: "https://github.com/pgvector/pgvector", type: "tool" },
    { title: "Pinecone learning centre: vector databases", url: "https://www.pinecone.io/learn/vector-database/", type: "article" },
    { title: "Efficient and robust ANN search using HNSW (Malkov & Yashunin)", url: "https://arxiv.org/abs/1603.09320", type: "paper" },
    { title: "Qdrant documentation", url: "https://qdrant.tech/documentation/", type: "docs" },
    { title: "MTEB embedding leaderboard", url: "https://huggingface.co/spaces/mteb/leaderboard", type: "tool" },
    { title: "Vector Databases: from Embeddings to Applications (DeepLearning.AI)", url: "https://www.deeplearning.ai/short-courses/vector-databases-embeddings-applications/", type: "course" },
  ],
});
