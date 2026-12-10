export type WorkflowNode = {
  id: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  detail: string;
};

export type WorkflowEdge = {
  from: string;
  to: string;
  curve?: string;
};

export type Project = {
  number: string;
  title: string;
  category: string;
  summary: string;
  contribution: string;
  technologies: string[];
  note?: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
};

export const projects: Project[] = [
  {
    number: "01",
    title: "RL-Enabled Transaction Matching Agent",
    category: "MULTI-AGENT AI · REINFORCEMENT LEARNING · FINANCIAL RECONCILIATION",
    summary:
      "A reinforcement-learning-driven approach to custody reconciliation between Geneva and custodians. An enhanced ECSV pipeline combines deterministic processing with Matching and Verifier/Judge Agents.",
    contribution:
      "Designed the matching workflow, modeled reconciliation with state, action, and reward signals, and built the agent lifecycle using Agent Lightning. Langfuse provides prompt and decision tracing, monitoring, and auditability.",
    technologies: [
      "Python",
      "Agent Lightning",
      "LLMs",
      "Multi-Agent Systems",
      "Langfuse",
      "ECSV pipeline",
    ],
    note:
      "The resume describes the RL agent and ECSV dual-agent pipeline within one project entry; their exact production integration is not fully specified.",
    nodes: [
      {
        id: "input",
        title: "Transaction inputs",
        subtitle: "Geneva + custodians",
        x: 32,
        y: 70,
        detail:
          "Custody transaction data from Geneva and custodians enters the reconciliation workflow.",
      },
      {
        id: "ecsv",
        title: "ECSV pipeline",
        subtitle: "Ingest · normalize · cluster",
        x: 218,
        y: 70,
        detail:
          "An enhanced ECSV pipeline ingests and normalizes records, then applies deterministic clustering.",
      },
      {
        id: "candidates",
        title: "Candidate generation",
        subtitle: "Tolerance · 1:1 · M:N",
        x: 404,
        y: 70,
        detail:
          "Tolerance logic and candidate generation prepare both one-to-one and many-to-many match possibilities.",
      },
      {
        id: "matching",
        title: "Matching Agent",
        subtitle: "Extract · enrich · match",
        x: 590,
        y: 20,
        detail:
          "Extracts entities, enriches transaction meaning, and generates matching candidates for verification.",
      },
      {
        id: "verifier",
        title: "Verifier / Judge",
        subtitle: "Reason · validate",
        x: 590,
        y: 120,
        detail:
          "Applies semantic validation, domain-aware reasoning, and structured financial verification.",
      },
      {
        id: "rl",
        title: "RL agent",
        subtitle: "State → action → reward",
        x: 404,
        y: 244,
        detail:
          "Frames reconciliation as sequential decisions and supports policy iteration from operational outcomes.",
      },
      {
        id: "results",
        title: "Reconciliation results",
        subtitle: "Matched · review · unmatched",
        x: 218,
        y: 244,
        detail:
          "Produces reconciliation outcomes, including matched, unmatched, and cases that require review.",
      },
      {
        id: "observability",
        title: "Langfuse",
        subtitle: "Trace · monitor · audit",
        x: 32,
        y: 244,
        detail:
          "Supports prompt and input/output tracing, decision monitoring, auditability, and performance analytics.",
      },
    ],
    edges: [
      { from: "input", to: "ecsv" },
      { from: "ecsv", to: "candidates" },
      { from: "candidates", to: "matching", curve: "branch-up" },
      { from: "candidates", to: "verifier", curve: "branch-down" },
      { from: "matching", to: "rl", curve: "merge-up" },
      { from: "verifier", to: "rl", curve: "merge-down" },
      { from: "rl", to: "results" },
      { from: "results", to: "observability" },
    ],
  },
  {
    number: "02",
    title: "Workflow Automation Platform",
    category: "BACKEND ENGINEERING · WORKFLOW ORCHESTRATION · PROCESS AUTOMATION",
    summary:
      "A FastAPI platform for business processes such as invoice approvals and HR onboarding, with configurable templates and state-driven execution.",
    contribution:
      "Designed version-controlled workflow templates, runtime parameterization, modular task pipelines, conditional routing, approvals, notifications, asynchronous execution, exception handling, and audit history.",
    technologies: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Asynchronous processing",
      "Workflow orchestration",
    ],
    note:
      "The resume does not specify an internal database or message broker for this platform.",
    nodes: [
      {
        id: "business",
        title: "Business process",
        subtitle: "Invoice · HR onboarding",
        x: 32,
        y: 70,
        detail:
          "Invoice approvals and HR onboarding are examples of business processes orchestrated by the platform.",
      },
      {
        id: "fastapi",
        title: "FastAPI backend",
        subtitle: "REST · validate · create",
        x: 218,
        y: 70,
        detail:
          "REST endpoints handle requests, validate inputs, and create workflow instances.",
      },
      {
        id: "config",
        title: "Configuration engine",
        subtitle: "Templates · versions · params",
        x: 404,
        y: 70,
        detail:
          "Reusable, version-controlled templates and runtime parameters define each workflow.",
      },
      {
        id: "execution",
        title: "Execution engine",
        subtitle: "State-driven task execution",
        x: 590,
        y: 70,
        detail:
          "Executes modular workflow steps based on state, coordinating asynchronous task processing.",
      },
      {
        id: "decision",
        title: "Decision engine",
        subtitle: "Conditional routing",
        x: 404,
        y: 172,
        detail:
          "Evaluates conditions and routes execution through dynamic workflow branches.",
      },
      {
        id: "tasks",
        title: "Task engine",
        subtitle: "Assignment · approval · SLA",
        x: 590,
        y: 172,
        detail:
          "Manages task assignment, lifecycle tracking, approvals, and SLA enforcement.",
      },
      {
        id: "notifications",
        title: "Notifications",
        subtitle: "Email · workflow updates",
        x: 404,
        y: 270,
        detail:
          "Sends emails and workflow notifications as part of modular process execution.",
      },
      {
        id: "exceptions",
        title: "Exception handling",
        subtitle: "Failures · recovery paths",
        x: 590,
        y: 270,
        detail:
          "Handles exception and failure paths within the workflow engine.",
      },
      {
        id: "completion",
        title: "Workflow outcome",
        subtitle: "Approved · rejected · done",
        x: 218,
        y: 270,
        detail:
          "Workflow instances reach an outcome such as approved, rejected, or completed.",
      },
      {
        id: "audit",
        title: "Execution history",
        subtitle: "Logs · audit · traceability",
        x: 32,
        y: 270,
        detail:
          "Structured logging, audit trails, and execution history make workflow runs traceable.",
      },
    ],
    edges: [
      { from: "business", to: "fastapi" },
      { from: "fastapi", to: "config" },
      { from: "config", to: "execution" },
      { from: "execution", to: "decision", curve: "branch-down" },
      { from: "execution", to: "tasks" },
      { from: "decision", to: "notifications" },
      { from: "tasks", to: "exceptions" },
      { from: "notifications", to: "completion", curve: "merge-up" },
      { from: "exceptions", to: "completion", curve: "merge-down" },
      { from: "completion", to: "audit" },
    ],
  },
  {
    number: "03",
    title: "AI-Powered Notes Recommendation & Reconciliation Intelligence",
    category: "SEMANTIC SEARCH · RECOMMENDATION · AGENTIC AI",
    summary:
      "A semantic retrieval and ranking system that surfaces comparable historical transactions and notes to support reconciliation.",
    contribution:
      "Developed embeddings, cosine similarity, TF-IDF, and frequency/recency weighting; built an agentic resolution workflow, policy-validated synthetic notes, and a reconciliation chatbot. FastAPI, MongoDB, RabbitMQ, and Azure support processing and messaging.",
    technologies: [
      "Python",
      "FastAPI",
      "MongoDB",
      "RabbitMQ",
      "Azure",
      "Embeddings",
      "TF-IDF",
      "Cosine similarity",
      "LangChain",
    ],
    note:
      "Presented as semantic retrieval and recommendation; the resume does not explicitly describe a complete RAG generation pipeline.",
    nodes: [
      {
        id: "inputs",
        title: "Transactions & notes",
        subtitle: "Current + historical data",
        x: 32,
        y: 70,
        detail:
          "Current transaction information and historical notes provide context for recommendation.",
      },
      {
        id: "api",
        title: "FastAPI processing",
        subtitle: "Requests · orchestration",
        x: 218,
        y: 70,
        detail:
          "FastAPI handles requests and orchestrates the transaction and notes processing pipeline.",
      },
      {
        id: "data",
        title: "Data & messaging",
        subtitle: "MongoDB · RabbitMQ · Azure",
        x: 404,
        y: 70,
        detail:
          "MongoDB supports persistence, RabbitMQ supports messaging, and Azure supports the deployed pipeline.",
      },
      {
        id: "retrieval",
        title: "Semantic retrieval",
        subtitle: "Embeddings · TF-IDF · ranking",
        x: 590,
        y: 70,
        detail:
          "Embeddings, cosine similarity, TF-IDF, and frequency/recency weighting rank comparable historical notes.",
      },
      {
        id: "resolution",
        title: "Agentic resolution",
        subtitle: "Context · candidates · resolution",
        x: 590,
        y: 172,
        detail:
          "Combines historical context and candidate analysis in an agentic resolution workflow.",
      },
      {
        id: "synthetic",
        title: "Synthetic notes",
        subtitle: "Policy-validated generation",
        x: 404,
        y: 270,
        detail:
          "Generates synthetic notes subject to policy validation.",
      },
      {
        id: "chatbot",
        title: "Reconciliation chatbot",
        subtitle: "Grounded break explanations",
        x: 590,
        y: 270,
        detail:
          "Provides data-grounded explanations for transaction breaks through a reconciliation chatbot.",
      },
      {
        id: "final",
        title: "Reconciliation intelligence",
        subtitle: "Relevant notes · resolution",
        x: 218,
        y: 270,
        detail:
          "Surfaces relevant notes, suggested resolution, and explanation to support reconciliation.",
      },
    ],
    edges: [
      { from: "inputs", to: "api" },
      { from: "api", to: "data" },
      { from: "data", to: "retrieval" },
      { from: "retrieval", to: "resolution" },
      { from: "resolution", to: "synthetic", curve: "branch-up" },
      { from: "resolution", to: "chatbot" },
      { from: "synthetic", to: "final", curve: "merge-up" },
      { from: "chatbot", to: "final", curve: "merge-down" },
    ],
  },
];

export const skills = [
  {
    category: "Programming languages",
    items: ["Python", "C", "Java"],
  },
  {
    category: "Generative AI & agents",
    items: [
      "LLMs",
      "Agentic AI",
      "Multi-Agent Systems",
      "RAG",
      "Prompt Engineering",
      "LLM Fine-Tuning",
      "Instruction Tuning",
      "Function Calling",
      "Tool-Using Agents",
      "Autonomous Agents",
    ],
  },
  {
    category: "Agent frameworks",
    items: [
      "LangChain",
      "LangGraph",
      "Agent Lightning",
      "AutoGen",
      "CrewAI",
      "OpenAI Assistants API",
    ],
  },
  {
    category: "Machine learning",
    items: [
      "Supervised & Unsupervised Learning",
      "Model Training & Evaluation",
      "Feature Engineering",
      "Neural Networks",
      "CNNs",
      "RNNs",
      "Transformers",
      "Hyperparameter Tuning",
    ],
  },
  {
    category: "Frameworks & libraries",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Hugging Face",
      "scikit-learn",
      "OpenCV",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Flask",
      "FastAPI",
      "MLflow",
    ],
  },
  {
    category: "Vector search",
    items: [
      "FAISS",
      "Weaviate",
      "Chroma",
      "Pinecone",
      "Azure Cognitive Search",
      "Embedding Models",
    ],
  },
  {
    category: "Cloud & AI services",
    items: [
      "AWS EC2 · S3 · Lambda · SQS",
      "AWS Glue · Step Functions · DynamoDB · SageMaker",
      "Azure Machine Learning",
      "Azure AI Foundry",
      "Azure OpenAI Service",
      "Azure Functions · App Service",
      "Databricks on Azure",
    ],
  },
  {
    category: "MLOps & infrastructure",
    items: [
      "ML CI/CD",
      "Model Monitoring",
      "Experiment Tracking",
      "Docker",
      "Kubernetes",
      "Helm",
      "REST APIs",
      "Inference Optimization",
    ],
  },
  {
    category: "Engineering foundations",
    items: [
      "Microservices",
      "Distributed Systems",
      "Enterprise AI Integration",
      "Git",
      "Linux Shell",
      "VS Code",
      "PyCharm",
      "Jupyter Notebook",
    ],
  },
];

export const experience = [
  {
    title: "Generative AI Engineer",
    company: "Edwil Software Pvt Ltd",
    location: "Hyderabad, India",
    period: "August 2025 — Present",
    description:
      "Building AI-enabled financial reconciliation and business process automation systems.",
    highlights: [
      "Designed an RL-driven transaction matching agent for Geneva and custodian reconciliation.",
      "Built an enhanced ECSV pipeline and Matching and Verifier/Judge Agents.",
      "Developed a configurable FastAPI workflow automation platform for invoice and HR processes.",
      "Established model tracing and decision observability with Langfuse.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Technology",
    specialization: "Information Technology",
    institution: "Malla Reddy Engineering College",
    location: "Hyderabad, India",
    period: "November 2021 — May 2025",
  },
  {
    degree: "Intermediate",
    specialization: "MPC",
    institution: "SR Junior College",
    location: "Hyderabad, India",
    period: "June 2018 — March 2020",
  },
];

export const certifications = [
  {
    name: "IBM AI Engineering Professional Certificate",
    issuer: "Coursera",
    date: "September 2026",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    date: "May 2024",
  },
  {
    name: "Python for Data Science",
    issuer: "NPTEL",
    date: "August 2023",
  },
];
