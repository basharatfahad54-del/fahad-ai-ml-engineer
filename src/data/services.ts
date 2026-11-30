export type ServiceIcon =
  | "sparkles"
  | "bot"
  | "book"
  | "scan"
  | "server"
  | "layout"
  | "database"

export type Service = {
  title: string
  desc: string
  icon: ServiceIcon
  tag: string
}

export const services: Service[] = [
  {
    title: "Custom AI Applications",
    desc: "Intelligent applications designed around a specific business workflow, from problem framing and architecture to implementation and delivery.",
    icon: "sparkles",
    tag: "AI engineering",
  },
  {
    title: "AI Agents & Automation",
    desc: "Tool-using Python agents and multi-step automation with permission gates, workspace boundaries, error handling, and audit-friendly execution logs.",
    icon: "bot",
    tag: "Agents",
  },
  {
    title: "RAG Chatbots & Knowledge Assistants",
    desc: "Retrieval-augmented generation systems that ground LLM answers in your own documents, with clear source handling and evaluation.",
    icon: "book",
    tag: "Generative AI",
  },
  {
    title: "Machine Learning & Computer Vision",
    desc: "Model development, data preparation, evaluation, and integration for machine learning, NLP, and medical or computer vision use cases.",
    icon: "scan",
    tag: "ML / CV",
  },
  {
    title: "Python & Node.js Backend APIs",
    desc: "FastAPI and Node.js services, REST APIs, database-backed backends, authentication, and integrations built for maintainable production use.",
    icon: "server",
    tag: "Backend",
  },
  {
    title: "AI-Powered Web Applications",
    desc: "Full-stack products combining React.js and TypeScript interfaces with Python and Node.js AI services, clear user flows, and reliable APIs.",
    icon: "layout",
    tag: "Full-stack",
  },
  {
    title: "Web Scraping & Data Processing",
    desc: "Reliable data extraction, cleaning, validation, and pipelines that turn unstructured sources into usable datasets and application-ready data.",
    icon: "database",
    tag: "Data",
  },
]
