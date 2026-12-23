export type ProductStatus = "private" | "live";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string[];
  features: string[];
  status: ProductStatus;
  github?: string;
  url?: string;
  website?: string;
  install?: string;
  license: string;
  /** Kept in the file but not shown on the site. */
  hidden?: boolean;
};

const all: Product[] = [
  {
    slug: "easyapi",
    name: "EasyAPI",
    tagline:
      "Fast like FastAPI. Easy enough to remember. Secure by default. AI and observability built in.",
    description: [
      "EasyAPI is a Python web framework built on Starlette and uvicorn with a deliberately smaller API surface than FastAPI. One import is enough: AI, flows, login, observability, and an architecture view all hang off the server object.",
      "Secure by default: security headers, per-IP rate limiting, 1 MB body cap, CORS off unless explicitly allowed, constant-time key checks, and localhost-only binding. A live architecture diagram at /arch shows your security layers in request order and flags anything that needs attention.",
      "AI is built in. server.ai.ask, server.ai.run (with tool calling), and server.ai.stream_response work identically across Anthropic, OpenAI, Groq, Azure, and Ollama. Multi-step flows support branching, checkpoints, and human-approval pause points.",
    ],
    features: [
      "One import for routes, auth, AI, flows, and observability",
      "Secure by default with a live /arch security dashboard",
      "Visual route builder at /builder that emits runnable Python",
      "Built-in AI with tool calling and per-user token budgets",
      "Multi-step flows with human-approval pause points",
      "Built-in observability: /metrics and /observability dashboard",
    ],
    status: "private",
    hidden: true,
    license: "MIT",
  },
  {
    slug: "simplutils",
    name: "simplutils",
    tagline:
      "A Python utility toolkit for making repetitive developer tasks faster and easier.",
    description: [
      "Built with AI-assisted development, simplutils brings 53 practical utilities across 16 groups into one Python package. It grew out of my own need to make repetitive developer tasks less tedious.",
      "Use it as a Python library, from the command line, through an interactive menu, or with a local web UI. Most utilities run locally; AI features use the provider you configure.",
      "The package is published on PyPI. Install the core package with `python -m pip install simplutils`, or choose optional extras for file, YAML, QR-code, and UI features.",
    ],
    features: [
      "53 utilities across 16 groups",
      "Python library, CLI, interactive menu, and local web UI",
      "No required dependencies for the core package",
      "Optional extras for file, YAML, QR-code, and UI tools",
      "AI utilities for summarization, JSON extraction, and classification",
      "Published on PyPI",
    ],
    status: "live",
    url: "https://pypi.org/project/simplutils/",
    website: "https://simplutils.santhanakrishnan.dev/",
    install: "python -m pip install simplutils",
    license: "MIT",
  },
];

export const products = all.filter((p) => !p.hidden);
