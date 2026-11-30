PB.topic({
  id: "devops-cicd",
  title: "DevOps, CI/CD & infrastructure as code",
  summary: "How teams ship safely and often: pipelines, testing, deployment strategies, Terraform, GitOps and how AI changes the pipeline.",
  time: "6 h",
  why: `<p>An architecture is only as good as the team's ability to deliver and change it. Architects define the delivery model: environments, pipelines, IaC, release strategies and the quality gates that now include AI evaluations.</p>`,
  explain: `<p><b>DevOps</b> is a culture and set of practices that brings development and operations together to deliver software quickly and reliably: automation, shared ownership, fast feedback and measurement.</p>
<h4>CI/CD</h4>
<ul><li><b>Continuous integration (CI):</b> every change is merged often and automatically built and tested (lint, unit tests, security scans).</li>
<li><b>Continuous delivery:</b> every change that passes is ready to release with one approval. <b>Continuous deployment:</b> released automatically.</li>
<li><b>Pipeline stages:</b> checkout → build → test → scan (SAST, dependencies, secrets, container) → package (image) → deploy to dev → integration/e2e tests → deploy to staging → approval → production → smoke tests and monitoring.</li>
<li><b>Tools:</b> GitHub Actions, Azure DevOps Pipelines, GitLab CI, Jenkins, AWS CodePipeline.</li></ul>
<h4>Deployment strategies</h4>
<ul><li><b>Rolling:</b> replace instances gradually.</li><li><b>Blue/green:</b> two environments; switch traffic at once; instant rollback.</li>
<li><b>Canary:</b> send a small percentage of traffic to the new version, watch metrics, expand.</li><li><b>Feature flags:</b> deploy code dark, switch features on per user/percentage.</li></ul>
<h4>Infrastructure as code (IaC)</h4>
<p>Define cloud resources in code, review and version them, and apply through pipelines. <b>Terraform/OpenTofu</b> (multi-cloud, HCL), <b>Bicep/ARM</b> (Azure), <b>CloudFormation/CDK</b> (AWS), <b>Pulumi</b> (general-purpose languages). Terraform keeps a <b>state</b> file mapping code to real resources; store it remotely with locking. <b>plan</b> shows changes before <b>apply</b>.</p>
<h4>GitOps</h4>
<p>Git is the source of truth for what runs; an agent (Argo CD, Flux) pulls and reconciles the environment. Every change is a pull request with review and history.</p>
<h4>Measuring delivery: DORA metrics</h4>
<p>Deployment frequency, lead time for changes, change failure rate, time to restore service.</p>
<h4>CI/CD for AI (LLMOps)</h4>
<p>Add stages for: <b>prompt and config versioning</b>, <b>evaluation suites</b> as quality gates, safety/red-team tests, data and index pipelines (re-embedding on document change), model version pinning, and canary releases watched on quality and cost metrics, not just errors.</p>`,
  analogy: `<p>CI/CD is a <b>modern car factory assembly line</b>: every car (change) passes the same automated stations (build, test, scan), defects are caught at the station that caused them, and only cars that pass every check leave the factory. IaC is the <b>factory blueprint</b>: you can build an identical factory anywhere from it. Canary releases are <b>letting a few customers test-drive</b> the new model before shipping to all dealers.</p>`,
  concepts: [
    { term: "DevOps", def: "Practices and culture uniting development and operations for fast, reliable delivery." },
    { term: "CI", def: "Continuous integration: automated build and test of every change, merged frequently." },
    { term: "CD", def: "Continuous delivery (releasable at any time) or continuous deployment (released automatically)." },
    { term: "Pipeline", def: "Automated sequence of stages that takes code from commit to production." },
    { term: "Blue/green", def: "Two identical environments; switch traffic to the new one and switch back to roll back." },
    { term: "Canary release", def: "Gradually shift a small share of traffic to a new version while monitoring." },
    { term: "Feature flag", def: "Runtime switch to enable or disable a feature without redeploying." },
    { term: "Infrastructure as code", def: "Managing infrastructure through versioned, reviewed code." },
    { term: "Terraform state", def: "File recording which real resources Terraform manages; stored remotely with locking." },
    { term: "Drift", def: "Difference between declared infrastructure and what actually exists." },
    { term: "GitOps", def: "Git as the source of truth, with automated reconciliation of environments." },
    { term: "DORA metrics", def: "Deployment frequency, lead time, change failure rate, time to restore." },
    { term: "SAST / SCA", def: "Static code security testing / software composition (dependency) analysis." },
    { term: "Shift left", def: "Doing testing and security earlier in the development process." },
  ],
  diagram: { type: "pipeline", title: "CI/CD pipeline for an AI service", steps: [{ t: "Commit / PR", s: "code, prompt, IaC" }, { t: "Build + unit tests", s: "lint, types" }, { t: "Security scans", s: "SAST, deps, secrets, image" }, { t: "AI evals", s: "golden set, safety", tone: "o" }, { t: "Deploy staging", s: "Terraform + Helm" }, { t: "Approve", s: "change gate" }, { t: "Canary prod", s: "quality, latency, cost" }], loop: "Automatic rollback if canary metrics breach thresholds." },
  examples: [
    { title: "GitHub Actions: test, eval, build, push", lang: "yaml", code: `name: rag-api
on: { push: { branches: [main] }, pull_request: {} }
permissions: { contents: read, id-token: write }     # OIDC to cloud, no stored keys
jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: pip install -r requirements-dev.txt
      - run: ruff check . && pytest -q tests/unit
      - name: AI evaluation gate
        run: pytest -q evals/ --maxfail=1          # fails the build if quality drops
        env: { LLM_ENDPOINT: \${{ secrets.EVAL_ENDPOINT }} }
      - run: docker build -t \${{ vars.REGISTRY }}/rag-api:\${{ github.sha }} .
      - uses: aquasecurity/trivy-action@0.28.0
        with: { image-ref: "\${{ vars.REGISTRY }}/rag-api:\${{ github.sha }}", severity: "CRITICAL,HIGH", exit-code: "1" }` },
    { title: "Terraform: storage for RAG documents (Azure)", lang: "hcl", code: `terraform {
  backend "azurerm" {}          # remote state with locking
}
resource "azurerm_storage_account" "docs" {
  name                          = "ragdocsprod01"
  resource_group_name           = var.rg
  location                      = "centralindia"
  account_tier                  = "Standard"
  account_replication_type      = "ZRS"
  public_network_access_enabled = false
  min_tls_version               = "TLS1_2"
  tags = { app = "policy-assistant", env = "prod", owner = "hr-digital" }
}` },
    { title: "Terraform workflow", lang: "bash", code: `terraform init      # providers + remote state
terraform fmt && terraform validate
terraform plan -out tf.plan     # review in the PR
terraform apply tf.plan         # via pipeline, not laptops` },
  ],
  starter: `<ul><li>Build a GitHub Actions pipeline that tests and builds a container.</li><li>Write Terraform for one resource; run plan/apply with remote state.</li><li>Know rolling, blue/green, canary and feature flags.</li><li>Know the DORA metrics.</li></ul>`,
  enterprise: `<ul><li>Reusable pipeline templates and Terraform modules owned by a platform team.</li><li>OIDC federation from CI to cloud (no long-lived keys); separate accounts/subscriptions per environment.</li><li>Policy as code (OPA/Conftest, Sentinel, Azure Policy) checked in pipelines.</li><li>Change management integration (ServiceNow) and audit trails for regulated industries.</li><li>Progressive delivery with automated rollback (Argo Rollouts, Flagger, deployment slots).</li><li>AI-specific gates: evals, safety tests, cost regression checks, prompt/model registries.</li></ul>`,
  architecture: `<p>The delivery model is part of the architecture: environments, promotion path, who approves what, and rollback. For AI, the "artefact" is code + prompts + model version + retrieval config + index version; version them together so a release is reproducible. Keep evaluation fast enough for CI (a small smoke set on PRs, the full set nightly or before release).</p>`,
  pitfalls: ["Manual changes in the cloud console that cause drift.", "Terraform state on a laptop or in Git.", "Storing cloud keys as CI secrets instead of OIDC.", "Pipelines with no security scanning.", "No rollback plan.", "Treating prompt changes as 'config' that skips tests."],
  handsOn: ["Create a pipeline: lint → test → eval → build → scan → push for your RAG API.", "Terraform a storage account/bucket and a key vault/secret, with remote state.", "Deploy with a canary using Argo Rollouts or App Service deployment slots."],
  cheatsheet: [["CI", "build + test every change"], ["CD", "always releasable / auto-release"], ["Strategies", "rolling, blue/green, canary, flags"], ["IaC", "Terraform, Bicep, CDK, Pulumi"], ["State", "remote + locked"], ["GitOps", "Argo CD / Flux reconcile from Git"], ["DORA", "frequency, lead time, CFR, MTTR"], ["AI gates", "evals, safety, cost regression"], ["Auth", "OIDC from CI, no stored keys"]],
  quiz: [
    { q: "Canary release means...", options: ["Deploy at night", "Shift a small share of traffic to the new version and monitor", "Run two environments and switch all at once", "Disable features"], answer: 1, why: "Gradual exposure with monitoring." },
    { q: "Where should Terraform state live?", options: ["Developer laptop", "Git repository", "Remote backend with locking", "Nowhere"], answer: 2, why: "Remote state with locking prevents conflicts and loss." },
    { q: "Which is a DORA metric?", options: ["Lines of code", "Change failure rate", "Number of tests", "Sprint velocity"], answer: 1, why: "DORA: deployment frequency, lead time, change failure rate, time to restore." },
    { q: "Best way for CI to authenticate to the cloud?", options: ["Long-lived access keys", "OIDC federation with short-lived tokens", "Admin password", "No authentication"], answer: 1, why: "OIDC removes stored secrets." },
    { q: "What AI-specific gate belongs in the pipeline?", options: ["Evaluation suite on a golden set", "Larger runners", "Manual screenshots", "None"], answer: 0, why: "Quality regressions must block release." },
  ],
  interview: [
    { q: "Describe a CI/CD pipeline you would set up for a GenAI application.", level: "mid",
      answer: `<p>On every PR: lint, unit tests, SAST, dependency and secret scanning, a fast eval smoke set, and Terraform plan. On merge: build and scan the container, sign it, push to the registry, apply IaC to dev, run integration tests and the full eval suite, deploy to staging. With approval: canary to production, watching error rate, latency, quality signals and cost per request, with automatic rollback. Prompts, model versions and retrieval config are versioned in the same repo or a registry and go through the same gates. CI authenticates to the cloud with OIDC.</p>`,
      points: ["PR checks incl. security", "Eval gates", "Image build, scan, sign", "IaC per environment", "Staging tests", "Canary + rollback", "Prompts/models versioned", "OIDC"],
      expect: "Standard DevOps plus AI-specific quality gates." },
    { q: "Blue/green vs canary: when do you use which?", level: "starter",
      answer: `<p>Blue/green keeps two full environments and switches all traffic at once; rollback is instant, but it costs double capacity during the switch and exposes all users at once. Canary sends a small percentage first and expands while monitoring, which limits blast radius and is ideal for AI changes whose quality must be observed on real traffic, but it needs good metrics and traffic splitting.</p>`,
      points: ["All-at-once vs gradual", "Rollback speed", "Cost", "Blast radius", "Metrics needed"],
      expect: "Trade-offs, not just definitions." },
    { q: "Why infrastructure as code, and how do you manage it at scale?", level: "mid",
      answer: `<p>IaC makes infrastructure reproducible, reviewable, versioned and auditable, and environments consistent. At scale: shared, versioned modules (network, AKS/EKS, AI services with secure defaults); remote state per environment with locking; plan in PRs and apply only from pipelines; policy as code to block insecure configurations; drift detection; tagging standards for cost; and a platform team owning the modules.</p>`,
      points: ["Reproducible, reviewable, auditable", "Reusable modules with secure defaults", "Remote state + locking", "Pipeline-only apply", "Policy as code", "Drift detection"],
      expect: "Beyond basics: governance of IaC across teams." },
  ],
  refs: [
    { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions", type: "docs" },
    { title: "Terraform: get started", url: "https://developer.hashicorp.com/terraform/tutorials", type: "course" },
    { title: "DORA research and metrics", url: "https://dora.dev/", type: "guide" },
    { title: "The Twelve-Factor App", url: "https://12factor.net/", type: "guide" },
    { title: "Azure DevOps Pipelines docs", url: "https://learn.microsoft.com/en-us/azure/devops/pipelines/", type: "docs" },
    { title: "OpenGitOps principles", url: "https://opengitops.dev/", type: "guide" },
    { title: "Martin Fowler: Continuous Integration", url: "https://martinfowler.com/articles/continuousIntegration.html", type: "article" },
  ],
});
