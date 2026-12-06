export type LabStatus = "planned" | "in-progress" | "live";

export type LabProject = {
  slug: string;
  title: string;
  oneLiner: string;
  description: string;
  methodology: string[];
  stack: string[];
  status: LabStatus;
  github?: string;
  benchmarkColumns?: string[];
  benchmarkRows?: string[][];
};

export const labProjects: LabProject[] = [
  {
    slug: "repo-surgeon",
    title: "repo-surgeon",
    oneLiner:
      "An agentic engineer that onboards to an unfamiliar repository, writes a plan, executes atomic changes under human approval, and reports its own success rate.",
    description:
      "repo-surgeon is a LangGraph-based agent that treats codebase changes as a plan-on-disk workflow: it inspects a repo, writes .agent/plan.md, executes one atomic change at a time, runs verification after each step, self-heals on failure, and hard-stops after N retries. A human approval gate sits before any write. A benchmark harness runs the agent against real open-source repositories with known issues and reports success rate, step count, and time-to-completion.",
    methodology: [
      "Plan-on-disk architecture: .agent/plan.md and .agent/report.md survive crashes and make every run inspectable.",
      "Atomic execution: one change per step, with tests, lint, and typecheck run after each step.",
      "Self-healing loop: failure triggers a bounded recovery attempt before escalating.",
      "Human approval gate before any write to the repository.",
      "Provider-agnostic via LiteLLM.",
      "Benchmark harness: run against 5–10 real open-source repos with known issues and report measured success rate.",
    ],
    stack: ["Python", "LangGraph", "LiteLLM", "tree-sitter", "Docker", "pytest"],
    status: "planned",
    benchmarkColumns: ["Repository", "Issue", "Status", "Steps", "Time"],
    benchmarkRows: [],
  },
  {
    slug: "rag-eval-lab",
    title: "RAG Evaluation Lab",
    oneLiner:
      "A measurement harness that tells you which RAG configuration actually works for a given corpus — and proves it with numbers.",
    description:
      "RAG Evaluation Lab compares chunking strategies, retrieval depth, and embedding models on a given document corpus, then measures retrieval quality, answer groundedness, citation accuracy, latency, and cost per query. The output is a leaderboard across configurations, not a chatbot. The point is to turn 'it works' into 'it works this well, compared to these alternatives.'",
    methodology: [
      "Corpus ingestion with configurable chunking strategies (fixed, semantic, recursive).",
      "Retrieval comparison across top-k depths and embedding models.",
      "Answer generation with citation tracking.",
      "Automated metrics: retrieval quality, groundedness, citation accuracy, latency, cost per query.",
      "Leaderboard dashboard showing which configuration wins for each corpus and why.",
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "RAGAS", "Streamlit"],
    status: "planned",
    benchmarkColumns: ["Configuration", "Retrieval", "Groundedness", "Latency", "Cost/query"],
    benchmarkRows: [],
  },
];