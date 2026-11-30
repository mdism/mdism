PB.topic({
  id: "kubernetes",
  title: "Kubernetes",
  summary: "Running and scaling containers across many machines: the core objects, how deployments and scaling work, and Kubernetes for AI and GPU workloads.",
  time: "7 h",
  why: `<p>Large enterprises run their platforms on Kubernetes (EKS, AKS, GKE, OpenShift). AI architects are expected to know when Kubernetes is worth it, the core objects, and how GPU model serving and autoscaling work on it.</p>`,
  explain: `<p><b>Kubernetes (K8s)</b> is an open-source system that runs containers across a <b>cluster</b> of machines and keeps them in the state you declare. You write YAML saying "I want 3 copies of this API, with this much CPU, reachable on this address"; Kubernetes makes it so and keeps it so (restarting failed containers, rescheduling when a machine dies). This is <b>declarative, desired-state</b> management.</p>
<h4>Architecture</h4>
<ul><li><b>Control plane:</b> API server (everything talks to it), etcd (state store), scheduler (places pods on nodes), controller manager (reconciles desired vs actual). Managed by the cloud in EKS/AKS/GKE.</li>
<li><b>Worker nodes:</b> machines running kubelet (node agent), a container runtime (containerd) and kube-proxy (networking).</li></ul>
<h4>Core objects</h4>
<ul><li><b>Pod:</b> smallest unit; one or more containers sharing network and storage.</li>
<li><b>Deployment:</b> manages stateless pods via ReplicaSets; rolling updates and rollbacks.</li>
<li><b>StatefulSet:</b> for stateful apps needing stable identity and storage (databases).</li>
<li><b>DaemonSet:</b> one pod per node (log agents, GPU drivers). <b>Job / CronJob:</b> run-to-completion and scheduled tasks (ingestion, batch embedding).</li>
<li><b>Service:</b> stable network address for a set of pods (ClusterIP, NodePort, LoadBalancer).</li>
<li><b>Ingress / Gateway API:</b> HTTP routing from outside to services.</li>
<li><b>ConfigMap / Secret:</b> configuration and sensitive values injected into pods.</li>
<li><b>PersistentVolume / PVC / StorageClass:</b> storage for pods.</li>
<li><b>Namespace:</b> logical partition for teams/environments, with RBAC and quotas.</li></ul>
<h4>Scaling and health</h4>
<p><b>Requests and limits</b> set CPU/memory per container. <b>Liveness</b> probes restart stuck containers; <b>readiness</b> probes keep traffic away until ready. <b>HPA</b> scales pods on CPU/memory/custom metrics; <b>KEDA</b> scales on events such as queue length; <b>Cluster Autoscaler</b> or <b>Karpenter</b> adds nodes.</p>
<h4>Ecosystem</h4>
<p><b>Helm</b> (package charts), <b>Kustomize</b> (overlays), <b>Argo CD / Flux</b> (GitOps), service meshes (Istio, Linkerd) for mTLS and traffic control, Prometheus/Grafana for monitoring.</p>
<h4>Kubernetes for AI</h4>
<p>GPU node pools with the NVIDIA device plugin/GPU Operator; pods request <code>nvidia.com/gpu</code>; taints and tolerations keep non-GPU work off expensive nodes; model servers (vLLM, Triton, KServe, Ray Serve); autoscaling on queue depth or tokens; scale-to-zero for dev to save cost.</p>`,
  analogy: `<p>Kubernetes is an <b>orchestra conductor</b> for containers, or more practically, a <b>very strict restaurant manager</b>. You hand over the floor plan ("always 3 waiters on section A, 1 chef per 20 diners"). If a waiter goes home sick, the manager immediately brings in another; if the restaurant fills up, more staff are called in (autoscaling); new menu items are rolled out table by table (rolling update) and reverted if diners complain (rollback).</p>`,
  concepts: [
    { term: "Cluster", def: "A control plane plus worker nodes that run containerised workloads." },
    { term: "Pod", def: "Smallest deployable unit: one or more containers with shared network/storage." },
    { term: "Deployment", def: "Controller for stateless pods with replicas, rolling updates and rollback." },
    { term: "StatefulSet", def: "Controller for stateful pods with stable names and persistent volumes." },
    { term: "Service", def: "Stable virtual IP/DNS for a set of pods with load balancing." },
    { term: "Ingress / Gateway API", def: "Rules for routing external HTTP(S) traffic to services." },
    { term: "ConfigMap / Secret", def: "Objects that inject configuration and sensitive data into pods." },
    { term: "Namespace", def: "Logical isolation boundary for resources, RBAC and quotas." },
    { term: "HPA", def: "Horizontal Pod Autoscaler: adjusts replica count based on metrics." },
    { term: "KEDA", def: "Event-driven autoscaling (queues, streams), including scale to zero." },
    { term: "Readiness / liveness probe", def: "Health checks controlling traffic routing and restarts." },
    { term: "Helm", def: "Package manager for Kubernetes applications (charts)." },
    { term: "Taints and tolerations", def: "Mechanism to keep pods off nodes unless they explicitly tolerate them (e.g. GPU nodes)." },
    { term: "Operator", def: "Controller that automates managing a complex app on Kubernetes." },
    { term: "GitOps", def: "Cluster state kept in Git and applied automatically by tools like Argo CD or Flux." },
  ],
  diagram: { type: "layers", title: "Request path through a cluster", layers: [
    { t: "Outside", items: ["DNS", "cloud load balancer"] },
    { t: "Ingress / Gateway", items: ["TLS", "routes /api, /chat"] },
    { t: "Service", items: ["stable IP", "load-balances pods"] },
    { t: "Deployment → Pods", items: ["rag-api × 3", "HPA 3–20", "readiness probe"], tone: "o" },
    { t: "Config", items: ["ConfigMap", "Secret / external secrets", "ServiceAccount (workload identity)"] },
    { t: "Nodes", items: ["CPU pool", "GPU pool (tainted)", "Karpenter / autoscaler"] } ] },
  examples: [
    { title: "Deployment, Service and HPA for a RAG API", lang: "yaml", code: `apiVersion: apps/v1
kind: Deployment
metadata: { name: rag-api, namespace: ai }
spec:
  replicas: 3
  selector: { matchLabels: { app: rag-api } }
  template:
    metadata: { labels: { app: rag-api } }
    spec:
      serviceAccountName: rag-api          # mapped to cloud identity (IRSA / Workload Identity)
      containers:
      - name: api
        image: myregistry/rag-api:1.4.2
        ports: [{ containerPort: 8000 }]
        envFrom: [{ configMapRef: { name: rag-config } }]
        resources:
          requests: { cpu: "250m", memory: "512Mi" }
          limits:   { cpu: "1",    memory: "1Gi" }
        readinessProbe: { httpGet: { path: /health, port: 8000 }, periodSeconds: 5 }
        livenessProbe:  { httpGet: { path: /health, port: 8000 }, initialDelaySeconds: 20 }
---
apiVersion: v1
kind: Service
metadata: { name: rag-api, namespace: ai }
spec: { selector: { app: rag-api }, ports: [{ port: 80, targetPort: 8000 }] }
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: rag-api, namespace: ai }
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: rag-api }
  minReplicas: 3
  maxReplicas: 20
  metrics: [{ type: Resource, resource: { name: cpu, target: { type: Utilization, averageUtilization: 70 } } }]` },
    { title: "GPU model server pod (snippet)", lang: "yaml", code: `spec:
  tolerations: [{ key: "nvidia.com/gpu", operator: "Exists", effect: "NoSchedule" }]
  containers:
  - name: vllm
    image: vllm/vllm-openai:v0.6.3          # pin a tested version
    args: ["--model", "/models/llama-3.1-8b-instruct", "--max-model-len", "8192"]
    resources: { limits: { nvidia.com/gpu: 1 } }
    volumeMounts: [{ name: models, mountPath: /models }]` },
    { title: "Everyday kubectl", lang: "bash", code: `kubectl get pods -n ai
kubectl describe pod rag-api-7d9c -n ai
kubectl logs -f deploy/rag-api -n ai
kubectl rollout status deploy/rag-api -n ai
kubectl rollout undo deploy/rag-api -n ai
kubectl top pods -n ai
kubectl port-forward svc/rag-api 8000:80 -n ai` },
  ],
  starter: `<ul><li>Run kind or minikube locally; deploy an app with a Deployment and Service.</li><li>Use ConfigMaps/Secrets, probes, requests/limits.</li><li>Do a rolling update and rollback.</li><li>Add an HPA and load-test it.</li></ul>`,
  enterprise: `<ul><li>Managed clusters (EKS/AKS/GKE) with private API endpoints, workload identity (IRSA, Entra Workload ID), network policies.</li><li>Multi-tenancy: namespaces per team, RBAC, resource quotas, policy engines (Kyverno, OPA Gatekeeper), Pod Security Standards.</li><li>GitOps with Argo CD/Flux; Helm charts; progressive delivery (Argo Rollouts canaries).</li><li>Observability: Prometheus, Grafana, OpenTelemetry, centralised logs.</li><li>GPU platform: node pools, GPU Operator, time-slicing/MIG, KServe or Ray, Karpenter for cost-efficient capacity.</li><li>Upgrades every few months; cluster lifecycle planning.</li></ul>`,
  architecture: `<p>Kubernetes adds operational complexity; it pays off when you run many services, need portability across clouds/on-prem, want a shared platform with consistent tooling, or need fine control of GPU serving. For a handful of services, managed container platforms (Cloud Run, Container Apps, ECS/Fargate, App Runner) or serverless are often better. Use managed Kubernetes rather than running your own control plane.</p>`,
  pitfalls: ["Choosing Kubernetes for two small services.", "No resource requests/limits, so pods starve each other or get evicted.", "No readiness probe; traffic hits pods still loading a model.", "Secrets stored as plain base64 in Git.", "GPU nodes running non-GPU pods (no taints) and wasting money.", "Treating the cluster as a pet with manual kubectl changes instead of GitOps."],
  handsOn: ["Deploy your RAG API to kind with the YAML above; break it and watch Kubernetes heal it.", "Install Argo CD and deploy from a Git repo.", "Add KEDA to scale an ingestion worker on queue length."],
  cheatsheet: [["Pod", "smallest unit"], ["Deployment", "stateless, rolling update"], ["StatefulSet", "stable identity + storage"], ["Service / Ingress", "internal address / external routing"], ["Probes", "readiness = traffic, liveness = restart"], ["Scaling", "HPA pods, KEDA events, Karpenter nodes"], ["Config", "ConfigMap, Secret, external secrets"], ["AI", "GPU pools + taints, vLLM/KServe, queue-based scaling"], ["Managed", "EKS · AKS · GKE"]],
  quiz: [
    { q: "What is the smallest deployable unit in Kubernetes?", options: ["Container", "Pod", "Node", "Deployment"], answer: 1, why: "Pods wrap one or more containers." },
    { q: "Which object gives a stable address for a set of pods?", options: ["ConfigMap", "Service", "Namespace", "Job"], answer: 1, why: "Services provide stable IP/DNS and load balancing." },
    { q: "Pods are receiving traffic before the model finishes loading. Fix?", options: ["Liveness probe", "Readiness probe", "More replicas", "Bigger node"], answer: 1, why: "Readiness controls when a pod receives traffic." },
    { q: "Scale an ingestion worker based on queue length with...", options: ["HPA on CPU only", "KEDA", "DaemonSet", "StatefulSet"], answer: 1, why: "KEDA supports event-driven scaling incl. queues." },
    { q: "How do you keep general workloads off GPU nodes?", options: ["Labels only", "Taints on GPU nodes + tolerations on GPU pods", "Namespaces", "Bigger requests"], answer: 1, why: "Taints repel pods that do not tolerate them." },
    { q: "GitOps means...", options: ["Using GitHub for code only", "Desired cluster state lives in Git and is applied automatically", "Running git inside pods", "Manual kubectl apply"], answer: 1, why: "Argo CD/Flux reconcile the cluster to Git." },
  ],
  interview: [
    { q: "Explain the main Kubernetes components and objects.", level: "starter",
      answer: `<p>Control plane: API server, etcd, scheduler, controller manager. Nodes run kubelet, a container runtime and kube-proxy. Workloads: pods, managed by Deployments (stateless), StatefulSets (stateful), DaemonSets, Jobs. Networking: Services and Ingress/Gateway. Config: ConfigMaps and Secrets. Storage: PVs and PVCs. Organisation: namespaces with RBAC. Kubernetes continuously reconciles actual state to the declared state.</p>`,
      points: ["Control plane parts", "Node parts", "Workload objects", "Services/Ingress", "Config and storage", "Desired-state reconciliation"],
      expect: "Structured overview, not a random list." },
    { q: "When would you not use Kubernetes?", level: "mid",
      answer: `<p>When there are only a few services, a small team without platform skills, spiky or low traffic that suits serverless, or when a managed container service meets the needs. Kubernetes brings upgrade, security and operations overhead. I would choose Cloud Run, Container Apps, ECS/Fargate or Functions first, and move to Kubernetes when scale, portability, many teams or GPU control justify a platform.</p>`,
      points: ["Operational overhead", "Team skills", "Simpler managed alternatives", "When K8s pays off"],
      expect: "Mature judgement: architects avoid unnecessary complexity." },
    { q: "How would you run and scale LLM inference on Kubernetes?", level: "senior",
      answer: `<p>A dedicated GPU node pool with taints, the NVIDIA GPU Operator, and Karpenter or cluster autoscaler to add GPU nodes. Model server (vLLM/TGI/Triton, optionally via KServe) as a Deployment requesting GPUs, with weights from object storage cached on local NVMe or a shared volume to cut start time. Readiness probes after model load. Autoscale on queue depth, concurrent requests or tokens per second rather than CPU, with a minimum warm replica for latency. Put an AI gateway in front for routing and limits. Monitor GPU utilisation and cost; consider MIG/time-slicing for small models and scale-to-zero in non-prod.</p>`,
      points: ["GPU node pool + taints + operator", "Serving engine", "Weights caching", "Readiness after load", "Scale on queue/tokens", "Warm minimum", "GPU utilisation and cost"],
      expect: "Concrete knowledge of the specific problems of GPU serving." },
    { q: "How do you secure a Kubernetes cluster?", level: "mid",
      answer: `<p>Private API endpoint and RBAC with SSO; namespaces and network policies; workload identity instead of node-wide credentials; secrets from an external store (External Secrets, CSI driver) with encryption; Pod Security Standards (non-root, no privilege); admission policies (Kyverno/Gatekeeper) to enforce signed images from trusted registries; image scanning; regular upgrades; audit logs; runtime threat detection.</p>`,
      points: ["API access + RBAC", "Network policies", "Workload identity", "External secrets", "Pod security", "Admission policies + signed images", "Upgrades + audit"],
      expect: "Layered, practical controls." },
  ],
  refs: [
    { title: "Kubernetes concepts overview", url: "https://kubernetes.io/docs/concepts/overview/", type: "docs" },
    { title: "Kubernetes basics tutorial", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/", type: "course" },
    { title: "Horizontal Pod Autoscaling", url: "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/", type: "docs" },
    { title: "KEDA", url: "https://keda.sh/", type: "docs" },
    { title: "KServe", url: "https://kserve.github.io/website/", type: "docs" },
    { title: "Argo CD", url: "https://argo-cd.readthedocs.io/", type: "docs" },
    { title: "CNCF: Certified Kubernetes Administrator (CKA)", url: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", type: "cert" },
  ],
});
