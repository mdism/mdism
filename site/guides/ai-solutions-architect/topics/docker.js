PB.topic({
  id: "docker",
  title: "Docker & containers",
  summary: "Packaging an application with everything it needs so it runs the same everywhere, and doing it securely and small.",
  time: "5 h",
  why: `<p>Almost every AI service you design ships as a container: the RAG API, the agent worker, the model server. Interviewers ask about images vs containers, Dockerfiles, image size, security and how containers differ from VMs. You already use Docker; this topic sharpens the vocabulary and best practices.</p>`,
  explain: `<p>A <b>container</b> is a running process isolated from others, with its own filesystem, network and limits, sharing the host's operating-system kernel. It starts in seconds and uses far less memory than a <b>virtual machine</b>, which runs a whole guest OS.</p>
<ul><li><b>Image:</b> a read-only template (app code + runtime + libraries), built in <b>layers</b>. </li>
<li><b>Container:</b> a running instance of an image.</li>
<li><b>Dockerfile:</b> the recipe to build an image, one layer per instruction.</li>
<li><b>Registry:</b> where images are stored and pulled from (Docker Hub, Amazon ECR, Azure Container Registry, GitHub Container Registry).</li>
<li><b>Volume:</b> persistent storage that outlives a container.</li>
<li><b>Network:</b> containers talk over virtual networks; ports are published to the host.</li>
<li><b>Docker Compose:</b> defines multi-container apps (API + Postgres + vector DB + Redis) in one YAML file for local development.</li></ul>
<h4>Best practices</h4>
<ul><li><b>Small base images</b> (python:3.12-slim, distroless) and <b>multi-stage builds</b> so build tools do not ship to production.</li>
<li><b>Order layers for caching:</b> copy dependency files and install first, then copy source code.</li>
<li><b>Run as non-root</b>, read-only filesystem where possible, drop capabilities.</li>
<li><b>No secrets in images</b>: inject at runtime via environment or secret stores.</li>
<li><b>Pin versions</b> and scan images for vulnerabilities (Trivy, Docker Scout, ECR/ACR scanning); sign images (cosign).</li>
<li><b>One process per container</b>, health checks, log to stdout.</li>
<li>Use <b>.dockerignore</b> to keep data, .git and venvs out.</li></ul>
<h4>AI-specific</h4>
<p>Model weights are large: do not bake multi-GB weights into every image; mount from a volume or download at start from object storage, or use a dedicated model-serving image (vLLM, TGI, Ollama). GPU containers need the NVIDIA Container Toolkit and matching CUDA base images.</p>`,
  analogy: `<p>A container is a <b>shipping container</b>: whatever is inside (furniture, electronics), the crane, ship and truck handle it the same way. Before containers, every port needed special handling for every cargo ("works on my machine"). The image is the packing list and sealed box design; the container is the box actually on the ship. A VM is shipping a whole <b>warehouse</b> to move one sofa.</p>`,
  concepts: [
    { term: "Container", def: "An isolated running process with its own filesystem and network, sharing the host kernel." },
    { term: "Image", def: "Read-only, layered template from which containers are created." },
    { term: "Layer", def: "A cached filesystem change from one Dockerfile instruction; unchanged layers are reused." },
    { term: "Dockerfile", def: "Text file of instructions to build an image." },
    { term: "Multi-stage build", def: "Using several FROM stages so only the final artefacts go into the small runtime image." },
    { term: "Registry", def: "Service that stores and distributes images (ECR, ACR, GHCR, Docker Hub)." },
    { term: "Tag / digest", def: "Human label (myapp:1.4) vs immutable content hash (sha256:…) of an image." },
    { term: "Volume", def: "Persistent storage managed outside the container lifecycle." },
    { term: "Docker Compose", def: "Tool to define and run multi-container applications with a YAML file." },
    { term: "Namespaces / cgroups", def: "Linux features that provide container isolation and resource limits." },
    { term: "Distroless", def: "Minimal images with only the app and runtime, no shell or package manager." },
    { term: "OCI", def: "Open Container Initiative: standards for image format and runtimes, so images work across tools." },
  ],
  diagram: { type: "compare", title: "Virtual machine vs container", cols: [
    { t: "Virtual machine", items: ["Hardware → hypervisor → guest OS per VM → app", "Strong isolation", "GBs, boots in minutes", "Good for different OSes, legacy apps"] },
    { t: "Container", tone: "o", items: ["Hardware → host OS → container runtime → apps", "Process-level isolation, shared kernel", "MBs, starts in seconds", "Good for microservices, CI/CD, scaling"] } ] },
  examples: [
    { title: "Production Dockerfile for a FastAPI RAG service", lang: "dockerfile", code: `# ---- build stage ----
FROM python:3.12-slim AS build
WORKDIR /app
RUN pip install --no-cache-dir uv
COPY pyproject.toml uv.lock ./
RUN uv export --frozen > requirements.txt && \\
    pip install --no-cache-dir --prefix=/install -r requirements.txt

# ---- runtime stage ----
FROM python:3.12-slim
RUN useradd --create-home --uid 10001 app
WORKDIR /app
COPY --from=build /install /usr/local
COPY src/ ./src/
USER app
ENV PYTHONUNBUFFERED=1
EXPOSE 8000
HEALTHCHECK CMD python -c "import urllib.request;urllib.request.urlopen('http://localhost:8000/health')"
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]` },
    { title: "Local stack with Docker Compose", lang: "yaml", code: `services:
  api:
    build: .
    ports: ["8000:8000"]
    env_file: .env              # secrets stay out of the image
    depends_on: [db]
  db:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    volumes: ["pgdata:/var/lib/postgresql/data"]
  phoenix:
    image: arizephoenix/phoenix:latest   # tracing UI (pin a version in real use)
    ports: ["6006:6006"]
volumes:
  pgdata: {}` },
    { title: "Everyday commands", lang: "bash", code: `docker build -t rag-api:1.0 .
docker run -p 8000:8000 --env-file .env rag-api:1.0
docker ps            # running containers
docker logs -f <id>
docker exec -it <id> sh
docker compose up -d
docker image ls && docker system df
trivy image rag-api:1.0     # scan for vulnerabilities` },
  ],
  starter: `<ul><li>Write a Dockerfile for a Python API; build and run it.</li><li>Use Compose for API + database.</li><li>Understand images, containers, layers, volumes, ports.</li><li>Push an image to a registry.</li></ul>`,
  enterprise: `<ul><li>Approved, patched base images maintained centrally ("golden images").</li><li>CI builds with caching, SBOM generation, vulnerability scanning and signing; admission policies only allow signed images.</li><li>Private registries (ECR/ACR) with replication and retention rules.</li><li>Runtime security: non-root, read-only, seccomp/AppArmor, runtime threat detection.</li><li>Large model artefacts handled via object storage or model registries, not image layers.</li></ul>`,
  architecture: `<p>Containers give portability and consistent environments from laptop to cloud. Run them on managed container services (Cloud Run, Container Apps, ECS/Fargate) for simplicity, or Kubernetes for large, complex estates. Image size affects cold start and scaling speed; keep runtime images small and model weights separate.</p>`,
  pitfalls: ["Huge images with build tools, caches and test data inside.", "Running as root.", "Secrets in the Dockerfile or image layers.", "Using :latest in production (not reproducible).", "Copying source before installing dependencies, which breaks layer caching.", "Baking multi-GB model weights into every image version."],
  handsOn: ["Containerise your RAG API with a multi-stage build; compare image size before and after.", "Scan it with Trivy and fix the high findings.", "Run a local LLM with Ollama in Docker and call it from your API container."],
  cheatsheet: [["Image vs container", "template vs running instance"], ["Small", "slim/distroless + multi-stage"], ["Cache", "deps first, code last"], ["Security", "non-root, no secrets, scan, sign"], ["Tags", "pin version or digest, not :latest"], ["Compose", "local multi-container stacks"], ["Models", "weights in volumes/object storage"], ["VM vs container", "guest OS vs shared kernel"]],
  quiz: [
    { q: "What does a container share with the host?", options: ["Nothing", "The OS kernel", "The whole filesystem", "The hypervisor"], answer: 1, why: "Containers are isolated processes on a shared kernel." },
    { q: "Why use a multi-stage build?", options: ["To run multiple apps", "To keep build tools out of the final, smaller image", "To use more CPU", "To add secrets"], answer: 1, why: "Only runtime artefacts are copied into the last stage." },
    { q: "Why copy requirements.txt and install before copying source code?", options: ["Required syntax", "So dependency layers are cached when only code changes", "Security", "Smaller image"], answer: 1, why: "Layer caching speeds up rebuilds." },
    { q: "Where should API keys come from?", options: ["ENV lines in the Dockerfile", "Runtime injection from a secret store or environment", "Committed .env file", "Image labels"], answer: 1, why: "Never bake secrets into images." },
    { q: "Docker Compose is mainly for...", options: ["Running production Kubernetes", "Defining and running multi-container apps locally", "Scanning images", "Building VMs"], answer: 1, why: "Compose describes multi-service stacks." },
  ],
  interview: [
    { q: "What is the difference between a container and a virtual machine?", level: "starter",
      answer: `<p>A VM virtualises hardware and runs a full guest operating system on a hypervisor, so it is heavier (GBs, minutes to boot) but strongly isolated. A container virtualises at the OS level: it is an isolated process using namespaces and cgroups on the host kernel, so it is light (MBs, seconds) and ideal for packaging and scaling services. They are often combined: containers running on cloud VMs.</p>`,
      points: ["Hardware vs OS virtualisation", "Guest OS vs shared kernel", "Size and start time", "Isolation strength", "Often used together"],
      expect: "Accurate mechanism and trade-offs." },
    { q: "How do you make a Docker image small and secure?", level: "mid",
      answer: `<p>Use a minimal base (slim, alpine where compatible, or distroless); multi-stage builds; install only runtime dependencies with no caches; a .dockerignore; run as a non-root user; no secrets in layers; pin base image versions or digests; scan in CI with Trivy or Docker Scout and rebuild regularly for patches; sign images and enforce signatures at deploy time; generate an SBOM.</p>`,
      points: ["Minimal base", "Multi-stage", ".dockerignore", "Non-root", "No secrets", "Pinning", "Scan, patch, sign, SBOM"],
      expect: "A practical checklist showing production experience." },
    { q: "How would you containerise an LLM inference service?", level: "senior",
      answer: `<p>Use a purpose-built server image such as vLLM or TGI on a CUDA base matching the GPU drivers; keep model weights out of the image, pulled from object storage or a model registry into a mounted volume or cached on the node; expose an OpenAI-compatible API; configure health and readiness probes that wait for the model to load; set GPU resource requests; tune batching and max sequence length; and deploy on a GPU node pool with autoscaling based on queue depth or GPU utilisation.</p>`,
      points: ["Serving engine image", "CUDA/driver match", "Weights outside image", "Readiness after model load", "GPU requests", "Batching and autoscaling"],
      expect: "Awareness of the specific challenges of large models in containers." },
  ],
  refs: [
    { title: "Docker: Get started", url: "https://docs.docker.com/get-started/", type: "docs" },
    { title: "Dockerfile best practices", url: "https://docs.docker.com/build/building/best-practices/", type: "docs" },
    { title: "Multi-stage builds", url: "https://docs.docker.com/build/building/multi-stage/", type: "docs" },
    { title: "Docker Compose docs", url: "https://docs.docker.com/compose/", type: "docs" },
    { title: "Trivy vulnerability scanner", url: "https://trivy.dev/", type: "tool" },
    { title: "OWASP Docker Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html", type: "guide" },
  ],
});
