export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  year: string;
  scale?: string;
  stack: string[];
  image: string;
  links?: { label: string; url: string }[];
  accent: "cyan" | "gold";
};

export const PROJECTS: Project[] = [
  {
    slug: "medha",
    name: "Medha",
    tagline: "AI Interview Bot for Microsoft Teams",
    description:
      "End-to-end AI interviewer that joins a Teams meeting as a real participant. Live voice, adaptive question branching, transcript-anchored scoring, automated probe form delivery within minutes of the call.",
    category: "AI Product · Own Venture",
    year: "2026",
    stack: ["React", "Microsoft Graph SDK", "Azure Speech", "Gemini", "Node.js", "Azure VM"],
    image: "/images/medha-thumb.jpg",
    links: [{ label: "Watch demo", url: "https://www.youtube.com/watch?v=c07cvW-fWtw" }],
    accent: "cyan",
  },
  {
    slug: "aispire",
    name: "AISpire",
    tagline: "Visual AI Workflow Orchestrator",
    description:
      "Drag-and-drop canvas for designing AI agent pipelines. LLM nodes, file pickers, prompt factories, output renderers — all stitched together visually. Non-technical users can ship working AI workflows.",
    category: "AI Tool · Team Hackathon",
    year: "2024",
    stack: ["React", "React Flow", "AutoGPT", "Multi-LLM provider"],
    image: "/images/aispire.jpg",
    links: [{ label: "Watch demo", url: "https://www.youtube.com/watch?v=Lqzs4K85qxM" }],
    accent: "cyan",
  },
  {
    slug: "pestiary",
    name: "Pestiary",
    tagline: "AI Pest Triage for Service Businesses",
    description:
      "Customers describe pest problems in their own language. Pestiary identifies the most likely pest, scores 10 candidates across six evidence dimensions, recommends the right service from your catalog, and drafts a bilingual reply — all in under 30 seconds.",
    category: "Vertical AI · Client Work",
    year: "2026",
    stack: ["React", "Next.js", "DeepSeek", "LangChain", "Google Sheets", "Recharts"],
    image: "/images/pestiary.jpg",
    accent: "gold",
  },
  {
    slug: "irctc-disha",
    name: "IRCTC AskDisha",
    tagline: "India's Largest NLP Chatbot · 100M+ Users",
    description:
      "Built as primary frontend developer at CoRover in 2019. Multilingual conversation flows in English, Hindi, and regional languages. Same engine later powered GST, KSRTC, and NPCI chatbot deployments.",
    category: "Enterprise NLP · Reference Work",
    year: "2019",
    scale: "100M+ users",
    stack: ["NLP", "Multi-language", "Production scale"],
    image: "/images/irctc.png",
    accent: "cyan",
  },
  {
    slug: "ops-dashboard",
    name: "Operations Dashboard",
    tagline: "Multilingual Hospitality / Education Client",
    description:
      "Custom operations dashboard built for a higher-education client. Multilingual UI (French/English), role-based access, table-and-station management, real-time data flow.",
    category: "Custom Software · Freelance",
    year: "2018",
    stack: ["React", "Node.js", "MongoDB", "Multilingual i18n"],
    image: "/images/dashboard.png",
    accent: "cyan",
  },
];
