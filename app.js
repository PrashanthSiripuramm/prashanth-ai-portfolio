const skillGroups = [
  { title: "Programming languages", glyph: "</>", skills: "Python · C · Java" },
  { title: "Machine learning & deep learning", glyph: "ML", skills: "Model training and evaluation · Feature engineering · Neural networks · CNNs · RNNs · Transformers" },
  { title: "Generative & agentic AI", glyph: "✳", skills: "LLMs · Agentic and multi-agent systems · RAG · Prompt engineering · Fine-tuning · Function calling" },
  { title: "LLM & agent frameworks", glyph: "↗", skills: "LangChain · LangGraph · Agent Lightning · AutoGen · CrewAI · OpenAI Assistants API" },
  { title: "Retrieval & semantic search", glyph: "⌕", skills: "Embeddings · Semantic search · Azure Cognitive Search · Retrieval-Augmented Generation" },
  { title: "Vector databases", glyph: "▤", skills: "FAISS · Weaviate · Chroma · Pinecone · Azure Cognitive Search" },
  { title: "Cloud platforms", glyph: "☁", skills: "AWS · Azure · Azure OpenAI · Azure Machine Learning · SageMaker · Azure Functions" },
  { title: "MLOps & deployment", glyph: "⟳", skills: "MLflow · CI/CD for ML · Model monitoring · Experiment tracking · Docker · Kubernetes · Helm" },
  { title: "Backend development", glyph: "{ }", skills: "FastAPI · Flask · REST APIs · Microservices · Distributed systems" },
  { title: "Developer tools", glyph: "⌘", skills: "Git · Linux · VS Code · PyCharm · Jupyter Notebook · Python tooling" }
];

function renderNeuralNetwork() {
  const linksGroup = document.querySelector("#neural-links");
  const nodesGroup = document.querySelector("#neural-nodes");
  const particlesGroup = document.querySelector("#neural-particles");
  if (!linksGroup || !nodesGroup || !particlesGroup) return;

  const layers = [
    { x: 520, ys: [160, 270, 380, 490] },
    { x: 645, ys: [125, 215, 325, 435, 545] },
    { x: 770, ys: [160, 270, 380, 490] },
    { x: 895, ys: [215, 325, 435] }
  ];
  const signalEdges = new Set([2, 9, 17, 22, 31, 40, 48]);
  let edgeIndex = 0;

  layers.slice(0, -1).forEach((sourceLayer, layerIndex) => {
    const targetLayer = layers[layerIndex + 1];
    sourceLayer.ys.forEach((sourceY) => {
      targetLayer.ys.forEach((targetY) => {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const pathId = `neural-edge-${edgeIndex}`;
        path.setAttribute("id", pathId);
        path.setAttribute("d", `M ${sourceLayer.x} ${sourceY} C ${sourceLayer.x + 45} ${sourceY}, ${targetLayer.x - 45} ${targetY}, ${targetLayer.x} ${targetY}`);
        path.classList.add("neural-link");
        if (edgeIndex % 7 === 0) path.classList.add("neural-link-traced");
        linksGroup.append(path);

        if (signalEdges.has(edgeIndex)) {
          const particle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          const motion = document.createElementNS("http://www.w3.org/2000/svg", "animateMotion");
          const pathReference = document.createElementNS("http://www.w3.org/2000/svg", "mpath");
          particle.setAttribute("r", edgeIndex % 2 === 0 ? "2.7" : "2.2");
          particle.classList.add(edgeIndex % 2 === 0 ? "neural-particle" : "neural-particle-cyan");
          motion.setAttribute("dur", `${6 + edgeIndex % 4}s`);
          motion.setAttribute("begin", `-${edgeIndex % 6}s`);
          motion.setAttribute("repeatCount", "indefinite");
          pathReference.setAttribute("href", `#${pathId}`);
          motion.append(pathReference);
          particle.append(motion);
          particlesGroup.append(particle);
        }
        edgeIndex += 1;
      });
    });
  });

  layers.forEach((layer, layerIndex) => {
    layer.ys.forEach((y, nodeIndex) => {
      const halo = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      halo.setAttribute("cx", layer.x);
      halo.setAttribute("cy", y);
      halo.setAttribute("r", "9");
      halo.classList.add("neural-node-halo");
      nodesGroup.append(halo);

      const node = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      node.setAttribute("cx", layer.x);
      node.setAttribute("cy", y);
      node.setAttribute("r", "3.5");
      node.classList.add("neural-node");
      if (layerIndex % 2 === 1) node.classList.add("neural-node-cyan");
      node.style.setProperty("--delay", `${(layerIndex + nodeIndex) * 0.3}s`);
      nodesGroup.append(node);
    });
  });
}

renderNeuralNetwork();

const projects = [
  {
    id: "matching",
    shortTitle: "RL transaction matching",
    title: "RL-Enabled Transaction Matching Agent",
    category: "Multi-agent AI · Reinforcement learning · Financial reconciliation",
    date: "JUL 2026 — PRESENT",
    summary: "A reinforcement-learning-driven transaction matching system for custody reconciliation between Geneva and custodians. The documented portfolio view combines an ECSV pipeline, matching and verifier/judge agents, an RL lifecycle, and observability.",
    problem: "Custody reconciliation requires comparing transaction records from Geneva and custodians and evaluating potential matches; the resume describes moving beyond brittle rule-based systems.",
    solution: "An ECSV processing flow normalizes and clusters data, generates candidates using tolerance logic, and brings AI-assisted matching together with financial verification and a reinforcement learning lifecycle.",
    contribution: "Designed the matching workflow and candidate pipeline; developed Matching and Verifier/Judge Agents; modeled state, action, and reward signals; integrated Agent Lightning lifecycle practices and Langfuse observability.",
    caveat: "The resume describes the RL agent alongside the dual-agent pipeline, but does not specify their exact production integration. This diagram is an explanatory portfolio view, not a claim about a confirmed deployment topology.",
    stack: ["Python", "Agent Lightning", "LLMs", "Multi-agent systems", "Langfuse", "ECSV"],
    route: ["input", "pipeline", "candidates", "matchingAgent", "verifier", "rl", "results", "observability"],
    mobileHeight: 710,
    mobilePositions: { input: [180, 48], pipeline: [180, 136], candidates: [180, 224], matchingAgent: [95, 335], verifier: [265, 335], rl: [180, 440], results: [180, 545], observability: [180, 650] },
    nodes: [
      { id: "input", label: "Transaction inputs", subtitle: "Geneva + custodians", x: 100, y: 108, purpose: "Receives the financial transaction data used in custody reconciliation.", processing: "Brings together Geneva and custodian-side transaction records for the matching workflow.", input: "Geneva transactions and custodian transactions", output: "Transaction data for ECSV processing", tech: ["ECSV", "Financial data"] },
      { id: "pipeline", label: "ECSV data pipeline", subtitle: "Ingest · normalize · cluster", x: 315, y: 108, purpose: "Prepares the incoming transaction data for downstream candidate generation.", processing: "Ingestion, normalization, and deterministic clustering, as described in the architecture notes.", input: "Raw transaction files", output: "Normalized, clustered transaction groups", tech: ["Python", "ECSV pipeline"] },
      { id: "candidates", label: "Tolerance & candidates", subtitle: "1:1 and M:N candidates", x: 530, y: 108, purpose: "Applies tolerance logic and forms possible transaction matches.", processing: "Generates 1:1 and M:N candidate sets from the processed transaction data.", input: "Normalized transaction groups", output: "Candidate matches for agent review", tech: ["Tolerance logic", "Candidate generation"] },
      { id: "matchingAgent", label: "Matching agent", subtitle: "Extract · enrich · match", x: 715, y: 65, purpose: "Analyzes transaction information and proposes matching candidates.", processing: "Entity extraction, semantic enrichment, and candidate matching.", input: "Candidate transaction pairs or groups", output: "Proposed matches passed to verification", tech: ["LLMs", "Agent workflow"] },
      { id: "verifier", label: "Verifier / judge", subtitle: "Validate · reason · verify", x: 715, y: 190, purpose: "Checks proposed matches with domain-aware reasoning and financial verification.", processing: "Semantic validation and structured verification of candidate matches.", input: "Proposed candidate matches", output: "Verified decisions for reconciliation", tech: ["LLMs", "Financial verification"] },
      { id: "rl", label: "RL agent lifecycle", subtitle: "State · action · reward", x: 900, y: 125, purpose: "Represents the reinforcement-learning component described in the resume.", processing: "Models reconciliation as sequential decision-making and supports policy iteration through Agent Lightning.", input: "State, action, and reward signals from workflows", output: "Policy iteration and learning lifecycle", tech: ["Agent Lightning", "Reinforcement learning"] },
      { id: "results", label: "Reconciliation results", subtitle: "Matched · unmatched · review", x: 900, y: 270, purpose: "Presents the reconciliation outcomes identified in the project architecture notes.", processing: "Groups outcomes into matched, unmatched, and requires-review states.", input: "Matching and verification decisions", output: "Reconciliation result categories", tech: ["Reconciliation workflow"] },
      { id: "observability", label: "Langfuse observability", subtitle: "Trace · monitor · audit", x: 530, y: 300, purpose: "Provides model and agent observability for the documented project.", processing: "Prompt and input/output tracing, decision monitoring, auditability, and performance analytics.", input: "Agent and model execution information", output: "Traces and analytics for review", tech: ["Langfuse", "LLMOps"] }
    ],
    edges: [["input", "pipeline"], ["pipeline", "candidates"], ["candidates", "matchingAgent"], ["candidates", "verifier"], ["matchingAgent", "rl"], ["verifier", "rl"], ["rl", "results"], ["results", "observability"]]
  },
  {
    id: "workflow",
    shortTitle: "Workflow automation",
    title: "Workflow Automation Platform",
    category: "Backend engineering · Workflow orchestration · Process automation",
    date: "JAN 2025 — JUN 2026",
    summary: "A FastAPI-based platform for orchestrating business processes such as invoice approvals and HR onboarding, using reusable workflow templates and state-driven task execution.",
    problem: "Business processes such as invoice approvals and HR onboarding need configurable steps, conditional routing, approvals, and execution visibility.",
    solution: "A configurable workflow engine supports version-controlled templates, runtime parameters, modular task pipelines, asynchronous execution, exception handling, and audit trails.",
    contribution: "Developed the FastAPI orchestration platform and workflow configuration model; engineered modular actions, decisions, notifications, and approval pipelines; implemented task lifecycle tracking, SLA enforcement, and execution history.",
    caveat: "The resume does not identify an internal database or message broker for this platform. None is added to this architecture.",
    stack: ["Python", "FastAPI", "REST APIs", "Asynchronous processing", "Workflow orchestration"],
    route: ["input", "api", "configuration", "execution", "decision", "task", "notification", "completion", "observability"],
    mobileHeight: 805,
    mobilePositions: { input: [180, 45], api: [180, 128], configuration: [180, 211], execution: [180, 294], decision: [95, 397], task: [265, 397], notification: [265, 500], exception: [95, 500], completion: [180, 610], observability: [180, 713] },
    nodes: [
      { id: "input", label: "Business process input", subtitle: "Invoice · HR onboarding", x: 100, y: 110, purpose: "Starts a business workflow instance.", processing: "Accepts a process request such as invoice approval or HR onboarding.", input: "Process request and runtime parameters", output: "Workflow creation request", tech: ["Business process"] },
      { id: "api", label: "FastAPI backend", subtitle: "REST · validation · creation", x: 315, y: 110, purpose: "Provides the API layer for workflow requests and creation.", processing: "Handles REST requests, validates inputs, and creates workflow instances.", input: "Workflow creation request", output: "Validated workflow instance request", tech: ["Python", "FastAPI", "REST APIs"] },
      { id: "configuration", label: "Configuration engine", subtitle: "Templates · versions · params", x: 530, y: 110, purpose: "Resolves reusable workflow templates and their runtime configuration.", processing: "Uses version-controlled templates and runtime parameterization.", input: "Validated request and template reference", output: "Configured workflow definition", tech: ["Workflow templates", "Version control"] },
      { id: "execution", label: "Execution engine", subtitle: "State-driven task execution", x: 745, y: 110, purpose: "Runs configured workflow steps according to workflow state.", processing: "Coordinates state-driven modular task execution and asynchronous processing.", input: "Configured workflow definition", output: "Tasks and decisions for execution", tech: ["Asynchronous processing", "Workflow engine"] },
      { id: "decision", label: "Decision engine", subtitle: "Conditional routing", x: 950, y: 55, purpose: "Routes workflow execution through conditional branches.", processing: "Evaluates decisions and dynamic routing in modular workflow steps.", input: "Workflow state and decision conditions", output: "Selected workflow path", tech: ["Conditional routing"] },
      { id: "task", label: "Task engine", subtitle: "Assignments · approvals · SLA", x: 950, y: 160, purpose: "Manages task assignment, approvals, and lifecycle tracking.", processing: "Supports approval hierarchies, task lifecycle management, and SLA enforcement.", input: "Tasks selected by the workflow", output: "Task and approval status", tech: ["Task management", "Approvals"] },
      { id: "notification", label: "Notifications", subtitle: "Emails · workflow updates", x: 745, y: 270, purpose: "Communicates workflow events and updates.", processing: "Sends notifications and emails as steps in the workflow.", input: "Workflow task and state updates", output: "Workflow notifications", tech: ["Notifications", "Email"] },
      { id: "exception", label: "Exception handling", subtitle: "Failure paths", x: 530, y: 270, purpose: "Handles exceptions encountered during workflow execution.", processing: "Supports explicit exception-handling paths in modular workflows.", input: "Execution exceptions", output: "Handled or recorded exception state", tech: ["Exception handling"] },
      { id: "completion", label: "Workflow completion", subtitle: "Approved · rejected · done", x: 315, y: 270, purpose: "Represents terminal business workflow outcomes.", processing: "Completes the workflow with outcomes such as approved, rejected, or completed.", input: "Task and decision results", output: "Workflow outcome", tech: ["Workflow state"] },
      { id: "observability", label: "Execution observability", subtitle: "Logs · audit · history", x: 100, y: 270, purpose: "Makes workflow execution traceable for operations and debugging.", processing: "Uses structured logging, audit trails, and execution history.", input: "Workflow events and outcomes", output: "Traceable execution history", tech: ["Structured logging", "Audit trails"] }
    ],
    edges: [["input", "api"], ["api", "configuration"], ["configuration", "execution"], ["execution", "decision"], ["execution", "task"], ["task", "notification"], ["execution", "exception"], ["decision", "completion"], ["task", "completion"], ["notification", "completion"], ["exception", "completion"], ["completion", "observability"]]
  },
  {
    id: "notes",
    shortTitle: "Notes recommendation",
    title: "AI-Powered Notes Recommendation & Reconciliation Intelligence",
    category: "Semantic search · Recommendation · Agentic AI",
    date: "AUG 2025 — DEC 2025",
    summary: "A semantic retrieval and ranking system that surfaces comparable historical transactions and notes, with an agentic resolution workflow and a reconciliation chatbot.",
    problem: "Reconciliation cases can have limited coverage, making it useful to surface comparable historical transactions and notes and explain transaction breaks.",
    solution: "Semantic retrieval combines embeddings, cosine similarity, TF-IDF, and frequency/recency weighting. An agentic workflow supports policy-validated synthetic notes and data-grounded explanations.",
    contribution: "Developed semantic retrieval and ranking; built the agentic resolution workflow and reconciliation chatbot; orchestrated FastAPI pipelines with MongoDB and RabbitMQ on Azure.",
    caveat: "The source describes semantic retrieval and recommendation, but does not explicitly identify this project as a full RAG implementation.",
    stack: ["Python", "FastAPI", "MongoDB", "RabbitMQ", "Azure", "Embeddings", "TF-IDF", "LangChain"],
    route: ["input", "api", "data", "retrieval", "agent", "synthetic", "chatbot", "output"],
    mobileHeight: 710,
    mobilePositions: { input: [180, 48], api: [180, 136], data: [180, 224], retrieval: [180, 312], agent: [180, 400], synthetic: [95, 510], chatbot: [265, 510], output: [180, 615] },
    nodes: [
      { id: "input", label: "Transactions & notes", subtitle: "Current + historical records", x: 100, y: 110, purpose: "Receives current transaction data and historical notes for analysis.", processing: "Provides the inputs for retrieval and reconciliation intelligence.", input: "Current transactions and historical notes", output: "Data for processing", tech: ["Transaction data", "Notes"] },
      { id: "api", label: "FastAPI processing", subtitle: "Requests · orchestration", x: 315, y: 110, purpose: "Handles incoming requests and coordinates the processing pipeline.", processing: "Provides request handling and pipeline orchestration.", input: "Current transaction and note data", output: "Orchestrated processing request", tech: ["Python", "FastAPI"] },
      { id: "data", label: "Data & messaging", subtitle: "Persistence · queue · Azure", x: 530, y: 110, purpose: "Supports transaction and notes persistence and messaging in the documented solution.", processing: "MongoDB persistence and RabbitMQ messaging within an Azure-hosted processing setup.", input: "Pipeline records and processing messages", output: "Stored data and distributed work", tech: ["MongoDB", "RabbitMQ", "Azure"] },
      { id: "retrieval", label: "Semantic retrieval", subtitle: "Embeddings · TF-IDF · ranking", x: 745, y: 110, purpose: "Finds and ranks comparable historical transactions and notes.", processing: "Uses embeddings, cosine similarity, TF-IDF, and frequency/recency weighting.", input: "Current case and historical records", output: "Ranked comparable transaction notes", tech: ["Embeddings", "Cosine similarity", "TF-IDF"] },
      { id: "agent", label: "Agentic resolution", subtitle: "Context · analysis · resolution", x: 950, y: 110, purpose: "Coordinates candidate analysis and resolution generation.", processing: "Uses historical context and candidate analysis in an agentic resolution workflow.", input: "Ranked relevant historical context", output: "Resolution suggestions for downstream use", tech: ["LangChain", "Agentic workflow"] },
      { id: "synthetic", label: "Synthetic notes", subtitle: "Policy-validated generation", x: 950, y: 270, purpose: "Generates synthetic notes subject to policy validation.", processing: "Creates notes as part of the resolution workflow and validates them against policy.", input: "Resolution context", output: "Policy-validated synthetic note", tech: ["Policy validation", "Generative AI"] },
      { id: "chatbot", label: "Reconciliation chatbot", subtitle: "Data-grounded explanations", x: 745, y: 270, purpose: "Explains transaction breaks using the available data and workflow context.", processing: "Provides data-grounded explanations for reconciliation cases.", input: "Transaction break and relevant context", output: "Explanation for review", tech: ["Chatbot", "LangChain"] },
      { id: "output", label: "Reconciliation intelligence", subtitle: "Notes · suggestions · explanation", x: 530, y: 270, purpose: "Presents the final intelligence outputs described in the project notes.", processing: "Brings together relevant notes, suggested resolution, and explanation.", input: "Recommended notes and resolution outputs", output: "Reconciliation intelligence for users", tech: ["Semantic retrieval", "Agentic resolution"] }
    ],
    edges: [["input", "api"], ["api", "data"], ["data", "retrieval"], ["retrieval", "agent"], ["agent", "synthetic"], ["agent", "chatbot"], ["synthetic", "output"], ["chatbot", "output"]]
  }
];

const knowledge = [
  { tags: ["experience", "job", "work", "company", "employment", "edwil"], text: "Prashanth is a Generative AI Engineer at Edwil Software Pvt Ltd in Hyderabad. His resume lists employment from August 2025 to Present. His work includes AI systems for financial transaction reconciliation, workflow automation, and notes intelligence." },
  { tags: ["transaction", "matching", "geneva", "custodian", "rl", "reinforcement", "agent lightning"], text: "The RL-Enabled Transaction Matching Agent project is listed as July 2026 to Present. It addresses custody reconciliation between Geneva and custodians. The documented workflow includes ECSV ingestion, normalization and deterministic clustering; tolerance logic and 1:1/M:N candidates; Matching and Verifier/Judge Agents; state, action and reward signals; Agent Lightning; and Langfuse observability. The exact production integration between the RL agent and dual-agent pipeline is not fully specified." },
  { tags: ["workflow", "automation", "invoice", "hr", "fastapi", "approval", "async"], text: "The Workflow Automation Platform is listed as January 2025 to June 2026. It uses FastAPI for invoice approvals and HR onboarding. It includes configurable version-controlled templates, runtime parameters, state-driven task execution, conditional routing, approvals, notifications, asynchronous execution, exception handling, SLA tracking, structured logs, audit trails and execution history. The resume does not specify its database or message broker." },
  { tags: ["notes", "recommendation", "reconciliation", "semantic", "retrieval", "embedding", "tf-idf", "mongodb", "rabbitmq", "azure"], text: "The AI-Powered Notes Recommendation & Reconciliation Intelligence project is listed as August to December 2025. It ranks comparable historical transactions and notes using embeddings, cosine similarity, TF-IDF, and frequency/recency weighting. It includes an agentic resolution workflow, policy-validated synthetic notes, and a reconciliation chatbot. The documented stack includes FastAPI, MongoDB, RabbitMQ, Azure, and LangChain. The source does not explicitly describe it as a full RAG implementation." },
  { tags: ["skill", "technology", "python", "programming", "language", "framework"], text: "Resume-listed languages include Python, C, and Java. Frameworks and libraries include PyTorch, TensorFlow, Keras, Hugging Face Transformers, scikit-learn, OpenCV, Pandas, NumPy, Matplotlib, Flask, FastAPI, and MLflow. Agent frameworks include LangChain, LangGraph, Agent Lightning, AutoGen, CrewAI, and OpenAI Assistants API." },
  { tags: ["vector", "database", "search", "faiss", "weaviate", "chroma", "pinecone"], text: "Resume-listed vector databases and search technologies include FAISS, Weaviate, Chroma, Pinecone, Azure Cognitive Search, and embedding models." },
  { tags: ["cloud", "aws", "azure", "platform"], text: "Resume-listed cloud platforms are AWS and Azure. AWS services include EC2, S3, Lambda, SQS, Glue, Step Functions, DynamoDB, and SageMaker. Azure services include Azure Machine Learning, Azure AI Foundry, Azure OpenAI Service, Azure Functions, Azure App Service, Azure Cognitive Search, and Databricks on Azure." },
  { tags: ["education", "degree", "college", "study"], text: "Prashanth completed a Bachelor of Technology in Information Technology at Malla Reddy Engineering College in Hyderabad, from November 2021 to May 2025. He completed Intermediate, MPC, at SR Junior College from June 2018 to March 2020." },
  { tags: ["certification", "certificate", "certified", "nptel", "ibm", "microsoft"], text: "Resume-listed certifications are Microsoft Certified: Azure Fundamentals (May 2024), Python For Data Science from NPTEL (August 2023), and IBM AI Engineering Professional Certificate from Coursera (September 2026)." },
  { tags: ["contact", "email", "phone", "linkedin", "github", "reach"], text: "Contact details in the resume: siripuramprashanth012@gmail.com, +91-9515931021. LinkedIn: https://in.linkedin.com/in/prashanth012. GitHub: https://github.com/PrashanthSiripuramm." },
  { tags: ["rag", "retrieval augmented"], text: "The resume lists Retrieval-Augmented Generation (RAG) among Prashanth’s skills. The notes recommendation project source specifically describes semantic retrieval and recommendation and does not explicitly identify that project as a full RAG implementation." },
  { tags: ["ml", "machine learning", "deep learning", "model", "pytorch", "tensorflow"], text: "Resume-listed machine learning and deep learning skills include supervised and unsupervised learning, model training and evaluation, hyperparameter tuning, feature engineering, neural networks, CNNs, RNNs, Transformers, PyTorch, TensorFlow, and scikit-learn." }
];

const skillsContainer = document.querySelector("#skills-grid");
skillsContainer.innerHTML = skillGroups.map((group, index) => `
  <article class="skill-card reveal">
    <div class="skill-index"><span>AREA / ${String(index + 1).padStart(2, "0")}</span><span class="skill-glyph" aria-hidden="true">${escapeHtml(group.glyph)}</span></div>
    <h3>${escapeHtml(group.title)}</h3><p>${escapeHtml(group.skills)}</p>
  </article>`).join("");

const tabsContainer = document.querySelector("#project-tabs");
const projectPanel = document.querySelector("#project-panel");
let activeProjectIndex = 0;
let activeNodeId = null;
let selectedNodeId = null;
let flowTimer = null;
let flowPlaying = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let diagramMobileMode = window.matchMedia("(max-width: 700px)").matches;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function renderTabs() {
  tabsContainer.innerHTML = projects.map((project, index) => `
    <button class="project-tab" type="button" role="tab" id="project-tab-${project.id}" aria-controls="project-panel" aria-selected="${index === activeProjectIndex}" tabindex="${index === activeProjectIndex ? "0" : "-1"}" data-project-index="${index}">
      <span>${String(index + 1).padStart(2, "0")} / </span>${escapeHtml(project.shortTitle)}
    </button>`).join("");
}

function getNode(project, id) {
  return project.nodes.find((node) => node.id === id);
}

function endpoint(source, target, from, nodeWidth, nodeHeight) {
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const node = from ? source : target;
  const direction = from ? 1 : -1;
  const scale = Math.min((nodeWidth / 2) / Math.max(Math.abs(dx), 1), (nodeHeight / 2) / Math.max(Math.abs(dy), 1));
  return { x: node.x + dx * scale * direction, y: node.y + dy * scale * direction };
}

function edgePath(source, target, nodeWidth, nodeHeight) {
  const start = endpoint(source, target, true, nodeWidth, nodeHeight);
  const end = endpoint(source, target, false, nodeWidth, nodeHeight);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  if (Math.abs(dx) >= Math.abs(dy)) {
    return `M ${start.x} ${start.y} C ${start.x + dx * .42} ${start.y}, ${end.x - dx * .42} ${end.y}, ${end.x} ${end.y}`;
  }
  return `M ${start.x} ${start.y} C ${start.x} ${start.y + dy * .42}, ${end.x} ${end.y - dy * .42}, ${end.x} ${end.y}`;
}

function renderNodeDetails(project, nodeId) {
  const node = getNode(project, nodeId);
  if (!node) return;
  selectedNodeId = node.id;
  const details = projectPanel.querySelector("#node-details");
  details.innerHTML = `
    <p class="eyebrow">COMPONENT / ${escapeHtml(String(project.nodes.indexOf(node) + 1).padStart(2, "0"))}</p>
    <h4>${escapeHtml(node.label)}</h4><p>${escapeHtml(node.purpose)}</p>
    <div class="node-detail-block detail-processing"><strong>Processing</strong><span>${escapeHtml(node.processing)}</span></div>
    <div class="node-detail-block detail-input"><strong>Input</strong><span>${escapeHtml(node.input)}</span></div>
    <div class="node-detail-block detail-output"><strong>Output</strong><span>${escapeHtml(node.output)}</span></div>
    <ul class="technology-list">${node.tech.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  projectPanel.querySelectorAll(".flow-node").forEach((element) => {
    const isSelected = element.dataset.nodeId === selectedNodeId;
    element.classList.toggle("is-selected", isSelected);
    element.setAttribute("aria-pressed", String(isSelected));
  });
}

function setActiveNode(project, nodeId) {
  activeNodeId = nodeId;
  projectPanel.querySelectorAll(".flow-node").forEach((element) => {
    const isActive = element.dataset.nodeId === activeNodeId;
    element.classList.toggle("is-active", isActive);
  });
}

function pauseWorkflow() {
  flowPlaying = false;
  if (flowTimer) window.clearInterval(flowTimer);
  flowTimer = null;
  const svg = projectPanel.querySelector(".architecture-svg");
  if (svg && typeof svg.pauseAnimations === "function") svg.pauseAnimations();
  updateFlowControls();
}

function playWorkflow() {
  flowPlaying = true;
  const svg = projectPanel.querySelector(".architecture-svg");
  if (svg && typeof svg.unpauseAnimations === "function") svg.unpauseAnimations();
  const project = projects[activeProjectIndex];
  if (flowTimer) window.clearInterval(flowTimer);
  flowTimer = window.setInterval(() => {
    const currentIndex = project.route.indexOf(activeNodeId);
    setActiveNode(project, project.route[(currentIndex + 1) % project.route.length]);
  }, 1200);
  updateFlowControls();
}

function updateFlowControls() {
  const play = projectPanel.querySelector("[data-flow-action='play']");
  const pause = projectPanel.querySelector("[data-flow-action='pause']");
  if (!play || !pause) return;
  play.setAttribute("aria-pressed", String(flowPlaying));
  pause.setAttribute("aria-pressed", String(!flowPlaying));
}

function architectureMarkup(project) {
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  diagramMobileMode = mobile;
  const nodeWidth = mobile ? 146 : 156;
  const nodeHeight = mobile ? 62 : 66;
  const layoutNodes = project.nodes.map((node) => {
    const position = mobile && project.mobilePositions[node.id];
    return position ? { ...node, x: position[0], y: position[1] } : node;
  });
  const viewBox = mobile ? `0 0 360 ${project.mobileHeight}` : "0 0 1060 370";
  const paths = project.edges.map(([from, to], index) => {
    const source = layoutNodes.find((node) => node.id === from);
    const target = layoutNodes.find((node) => node.id === to);
    return `<path id="edge-${project.id}-${index}" class="flow-edge" d="${edgePath(source, target, nodeWidth, nodeHeight)}" />`;
  }).join("");
  const particles = project.edges.map((_, index) => `
    <circle class="flow-particle" r="3" aria-hidden="true">
      <animateMotion dur="${3.2 + (index % 4) * .45}s" repeatCount="indefinite" begin="${(index % 5) * .32}s">
        <mpath href="#edge-${project.id}-${index}"></mpath>
      </animateMotion>
    </circle>`).join("");
  const nodes = layoutNodes.map((node) => `
    <g class="flow-node" data-node-id="${node.id}" role="button" tabindex="0" aria-label="${escapeHtml(node.label)}: view component details" aria-pressed="false" transform="translate(${node.x - nodeWidth / 2} ${node.y - nodeHeight / 2})">
      <rect width="${nodeWidth}" height="${nodeHeight}" rx="4"></rect>
      <text class="node-index" x="10" y="12">${String(project.nodes.indexOf(getNode(project, node.id)) + 1).padStart(2, "0")}</text>
      <text class="node-label" x="${nodeWidth / 2}" y="29">${escapeHtml(node.label)}</text>
      <text class="node-subtitle" x="${nodeWidth / 2}" y="45">${escapeHtml(node.subtitle)}</text>
    </g>`).join("");
  return `<svg class="architecture-svg${mobile ? " architecture-svg-mobile" : ""}" viewBox="${viewBox}" role="img" aria-label="Interactive ${escapeHtml(project.title)} system workflow diagram" preserveAspectRatio="xMidYMid meet">
    <defs>
      <marker id="arrowhead" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 8 4 L 0 8 z" fill="rgba(143,166,181,.52)"></path></marker>
    </defs>
    <g>${paths}</g><g>${particles}</g><g>${nodes}</g>
  </svg>`;
}

function renderProject(index) {
  activeProjectIndex = index;
  const project = projects[index];
  selectedNodeId = project.nodes[0].id;
  activeNodeId = project.route[0];
  if (flowTimer) window.clearInterval(flowTimer);
  flowTimer = null;
  renderTabs();
  projectPanel.innerHTML = `
    <div class="project-summary">
      <div><p class="project-category">${escapeHtml(project.category)}</p><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.summary)}</p></div>
      <span class="project-date">${escapeHtml(project.date)}</span>
    </div>
    <div class="project-context">
      <div><h4>Problem context</h4><p>${escapeHtml(project.problem)}</p></div>
      <div><h4>Solution overview</h4><p>${escapeHtml(project.solution)}</p></div>
      <div><h4>Technology stack</h4><p>${escapeHtml(project.stack.join(" · "))}</p></div>
    </div>
    <div class="architecture-toolbar"><h4>System architecture &amp; execution flow</h4><div class="flow-controls"><button class="flow-control" type="button" data-flow-action="play" aria-pressed="${flowPlaying}">▶ Play workflow</button><button class="flow-control" type="button" data-flow-action="pause" aria-pressed="${!flowPlaying}">Ⅱ Pause</button></div></div>
    <div class="architecture-layout">
      <div class="architecture-canvas">${architectureMarkup(project)}</div>
      <aside class="node-details" id="node-details" aria-live="polite"></aside>
    </div>
    <div class="architecture-legend"><span class="legend-item"><span class="legend-dot"></span> Data flow</span><span class="legend-item">Select a component to inspect its role, input, output, and technologies.</span></div>
    <div class="project-contribution"><h4>My contribution</h4><p>${escapeHtml(project.contribution)}</p></div>
    <div class="project-contribution"><h4>Architecture note</h4><p>${escapeHtml(project.caveat)}</p></div>`;
  renderNodeDetails(project, selectedNodeId);
  if (flowPlaying) playWorkflow();
  else {
    const svg = projectPanel.querySelector(".architecture-svg");
    if (svg && typeof svg.pauseAnimations === "function") svg.pauseAnimations();
    updateFlowControls();
  }
}

tabsContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-project-index]");
  if (button) renderProject(Number(button.dataset.projectIndex));
});
tabsContainer.addEventListener("keydown", (event) => {
  if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const next = event.key === "Home" ? 0 : event.key === "End" ? projects.length - 1 : (activeProjectIndex + (event.key === "ArrowRight" ? 1 : projects.length - 1)) % projects.length;
  renderProject(next);
  tabsContainer.querySelector('[aria-selected="true"]').focus();
});
projectPanel.addEventListener("click", (event) => {
  const control = event.target.closest("[data-flow-action]");
  if (control) {
    if (control.dataset.flowAction === "play") playWorkflow();
    else pauseWorkflow();
    return;
  }
  const nodeElement = event.target.closest(".flow-node");
  if (nodeElement) renderNodeDetails(projects[activeProjectIndex], nodeElement.dataset.nodeId);
});
projectPanel.addEventListener("keydown", (event) => {
  if (!["Enter", " "].includes(event.key) || !event.target.matches(".flow-node")) return;
  event.preventDefault();
  renderNodeDetails(projects[activeProjectIndex], event.target.dataset.nodeId);
});

renderProject(0);
window.addEventListener("resize", () => {
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  if (mobile !== diagramMobileMode) renderProject(activeProjectIndex);
}, { passive: true });

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  primaryNav.classList.toggle("is-open", open);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

const observer = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: .12 })
  : null;
document.querySelectorAll(".reveal").forEach((element) => {
  if (observer) observer.observe(element);
  else element.classList.add("is-visible");
});
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

function tokenize(text) {
  return new Set(text.toLowerCase().match(/[a-z0-9+#.-]+/g) || []);
}

function findAnswer(question) {
  const questionTerms = tokenize(question);
  const stopWords = new Set(["what", "which", "who", "when", "where", "does", "did", "tell", "about", "how", "his", "her", "the", "and", "for", "are", "is", "can", "please", "me", "you", "your", "with", "from"]);
  const terms = [...questionTerms].filter((term) => !stopWords.has(term) && term.length > 1);
  if (!terms.length) return "Please ask about a specific project, skill, experience, education detail, certification, or contact method.";
  const ranked = knowledge.map((item) => {
    const tags = item.tags.map((tag) => tag.toLowerCase());
    let score = terms.reduce((sum, term) => sum + (tags.some((tag) => tag === term) ? 3 : tags.some((tag) => tag.includes(term) || term.includes(tag)) ? 1 : 0), 0);
    const textTerms = tokenize(item.text);
    score += terms.reduce((sum, term) => sum + (textTerms.has(term) ? .6 : 0), 0);
    return { item, score };
  }).sort((a, b) => b.score - a.score);
  if (ranked[0].score < 1.2) {
    return "I couldn’t find that detail in the supplied resume or project notes. I don’t want to guess; please contact Prashanth directly if you need more information.";
  }
  const answers = ranked.filter((candidate) => candidate.score >= Math.max(1.2, ranked[0].score * .55)).slice(0, 2);
  return answers.map((answer) => answer.item.text).join("\n\n");
}

const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector("#chat-messages");
function appendMessage(text, kind) {
  const message = document.createElement("div");
  message.className = `chat-message ${kind}-message`;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  message.append(paragraph);
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return message;
}
function askPortfolio(question) {
  if (!question.trim()) return;
  appendMessage(question.trim(), "user");
  const typing = appendMessage("Checking the provided portfolio information…", "assistant");
  typing.classList.add("is-typing");
  chatInput.disabled = true;
  window.setTimeout(() => {
    typing.querySelector("p").textContent = findAnswer(question);
    typing.classList.remove("is-typing");
    chatInput.disabled = false;
    chatInput.focus();
  }, 350);
}
chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput.value;
  chatInput.value = "";
  askPortfolio(question);
});
document.querySelector("#suggested-questions").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) askPortfolio(button.textContent);
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const fields = new FormData(form);
  const subject = `Portfolio inquiry from ${fields.get("name")}`;
  const body = `Name: ${fields.get("name")}\nEmail: ${fields.get("email")}\n\n${fields.get("message")}`;
  document.querySelector("#contact-feedback").textContent = "Your email app should open with the message draft. If it doesn’t, email siripuramprashanth012@gmail.com directly.";
  window.location.href = `mailto:siripuramprashanth012@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
