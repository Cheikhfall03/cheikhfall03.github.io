export const siteConfig = {
  name: "Cheikh Fall",
  title: "Full Stack Data Scientist & Machine Learning Engineer",
  description:
    "Cheikh Fall, full stack data scientist and machine learning engineer in Dakar: production machine learning, data engineering and analytics, and research on machine translation for low-resource African languages.",
  accentColor: "#1d4ed8",
  cv: "/Cheikh_Fall_CV.pdf",
  social: {
    email: "cheikh.fall.0398@gmail.com",
    linkedin: "https://www.linkedin.com/in/cheikhfall0398",
    github: "https://github.com/Cheikhfall03",
    huggingface: "https://huggingface.co/Fallovski",
  },
  aboutMe:
    "I'm a full stack data scientist and machine learning engineer at Alan in Dakar. I work across the data stack, from ingestion pipelines in Airflow and dbt to machine learning models in production and the analyses teams use to make decisions. I come from applied mathematics, with an MSc in Data Science from AIMS Senegal, and I research machine translation for Serer, a low-resource Senegalese language: my first-author paper was accepted at CNRIA 2026 (IEEE Xplore proceedings). I speak Wolof, French and English.",
  skills: [
    "Python",
    "SQL",
    "R",
    "PyTorch",
    "Transformers",
    "scikit-learn",
    "XGBoost",
    "FAISS",
    "LangGraph",
    "Vision-language models",
    "Snowflake",
    "dbt",
    "Airflow",
    "Metabase",
    "Docker",
    "MLflow",
    "Reinforcement learning",
  ],
  projects: [
    {
      name: "Neural Machine Translation from French to Serer",
      description:
        "First-author paper accepted at CNRIA 2026 (IEEE Xplore proceedings). Seven translation setups compared on 28,892 sentence pairs, from a Transformer trained from scratch to fine-tuned NLLB-200. Best model: 21.11 BLEU and 41.36 chrF, checked with a Wolof proximity probe, expert review and paired bootstrap tests.",
      link: "https://github.com/Cheikhfall03/Research_Fr_Srr_NMT",
      skills: ["NLLB-200", "Transformers", "LoRA"],
    },
    {
      name: "Agentic RAG assistants",
      description:
        "NewsAI and AgenticRAGChat: adaptive RAG and ReAct agents built with LangGraph, using Groq-hosted LLMs, ChromaDB, FAISS and web search.",
      link: "https://github.com/Cheikhfall03/Agentic-RAG-with-React-Agent",
      skills: ["LangGraph", "ChromaDB", "FAISS"],
    },
    {
      name: "Interval observer for a fishery model",
      description:
        "MSc thesis: a numerical interval observer for a discrete-time fishery model, which keeps the true state inside guaranteed bounds at every time step.",
      skills: ["Interval analysis", "Dynamical systems"],
    },
  ],
  experience: [
    {
      company: "Alan (formerly Tanel Health)",
      title: "Full Stack Data Scientist",
      dateRange: "Nov 2025 - Present",
      bullets: [
        "Built a two-stage pipeline that links pharmaceutical products across heterogeneous catalogs: a bi-encoder fine-tuned from doctobert-fr-base retrieves candidates with FAISS, then a cross-encoder reranks them, with hard negatives and threshold tuning for items that differ only in dosage or volume.",
        "Built a fraud detection system for reimbursement claims combining unsupervised anomaly detection and statistical rules, accounting for asymmetric error costs.",
        "Automated claims processing from supporting documents to reimbursement decision, using vision-language models to read prescriptions and identity documents, including low-quality and partly handwritten photos.",
        "Data engineering: historized order-time unit costs in Snowflake so Alan Shop margins are reliable, with a backfill of past unit cost prices through manually triggered Airflow syncs, refactored dbt views and updated Metabase dashboards.",
        "Analytics and storytelling: audited Amplitude event volumes, presented the findings to each event's owner and removed non-essential events with their agreement, significantly reducing analytics costs.",
        "Built a geospatial dashboard of healthcare providers in Senegal and Côte d'Ivoire, with geocoding of missing coordinates and cluster and density maps.",
      ],
    },
    {
      company: "Senelec (National Electricity Company of Senegal)",
      title: "Mathematical Modeling & AI Intern",
      dateRange: "Jul 2025 - Dec 2025",
      bullets: [
        "Modeled strategic interactions between electricity producers and buyers using evolutionary game theory.",
        "Adapted an agent-based framework for the West African Power Pool day-ahead market and trained bidding agents with MATD3 (multi-agent deep reinforcement learning).",
        "The learned bidding strategies outperformed naive baselines in scenario analyses on calibrated market data.",
      ],
    },
  ],
  education: [
    {
      school: "African Institute for Mathematical Sciences (AIMS), Senegal",
      degree: "MSc in Data Science",
      dateRange: "2024 - 2026",
      achievements: [
        "Thesis: neural machine translation from French to the low-resource Serer language, accepted at CNRIA 2026 (IEEE).",
      ],
    },
    {
      school: "Université Assane Seck de Ziguinchor",
      degree: "MSc in Mathematics and Applications",
      dateRange: "2021 - 2024",
      achievements: [
        "Thesis: numerical interval observer for a discrete-time fishery model (state estimation with guaranteed bounds).",
      ],
    },
    {
      school: "Université Assane Seck de Ziguinchor",
      degree: "BSc in Mathematics",
      dateRange: "2018 - 2021",
      achievements: [],
    },
    {
      school: "NVIDIA, DataCamp, IBM, WorldQuant University, AI Hub Senegal, AWS",
      degree: "Certifications",
      dateRange: "2025 - 2026",
      achievements: [
        "NVIDIA-Certified Associate: Generative AI LLMs (NVIDIA, 2026, valid until 2028)",
        "AI Engineer for Data Scientists Associate (DataCamp, 2025, valid until 2027)",
        "IBM AI Engineering Professional Certificate (IBM, 2026)",
        "Applied Data Science Lab (WorldQuant University, 2026)",
        "Data Science Certification (AI Hub Senegal, 2026)",
        "Fundamentals of Deep Learning (NVIDIA, 2025)",
        "AWS Educate Machine Learning Foundations (Amazon Web Services, 2025)",
      ],
    },
  ],
};
