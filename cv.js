/* ──────────────────────────────────────────────
   THE SINGLE SOURCE OF TRUTH — your whole CV.
   Used by the website (index.html), the PDF build
   and the npm CLI (cli.js). Edit only this file.
   ────────────────────────────────────────────── */
const CV = {
  name: "Fatih Can Akay",
  title: "AI Developer · Data Scientist",
  links: {
    email: "mailto:fatihcan.akay@gmail.com",
    github: "https://github.com/fcan-dev",
    huggingface: "https://huggingface.co/fatih-can",
    twitter: "https://x.com/fcan_traces",
  },
  linkLabels: { email: "fatihcan.akay@gmail.com", github: "github.com/fcan-dev", huggingface: "huggingface.co/fatih-can", twitter: "x.com/fcan_traces" },

  experience: [
    { company: "Statezero.ai", url: "https://statezero.ai", role: "Founder & AI Developer", period: "2025 - 2026",
      bullets: ["ASR → LLM → dashboard pipeline for call-centre insights, built from open-weight models end to end",
                "Company acquired by an insurance company"] },
    { company: "Knidos.xyz", url: "https://www.knidos.xyz", role: "Co-founder, Product", period: "2024",
      bullets: ["Blockchain node infrastructure business; raised $240K"] },
    { company: "Turkish Airlines", role: "Data Scientist, ML Developer", period: "2019 - 2024",
      bullets: ["Built a pricing model behind revenue optimization - used by 100+ analysts."] },
    { company: "Vodafone", role: "Finance Specialist", period: "2018 - 2019",
      bullets: ["Financial data analysis"] },
  ],

  projects: {
    active: [
      { t: "MiniCPM Tech Ambassador / OpenBMB - On-device models",
        links: { MiniCPM: "https://huggingface.co/openbmb/collections", OpenBMB: "https://openbmb.cn/en/" },
        hl: ["OpenBMB"] },
      { t: "Adaptive Harness Project / Cohere Labs Open Science Community", links: { "Cohere Labs": "https://cohere.com/labs" }, hl: ["Cohere Labs"] },
      { t: "Find-Flight / An agent skill for finding cheapest flights, 2,000+ total downloads", url: "https://www.npmjs.com/package/find-flight" },
      { t: "VibeBench TR / Subjective Comparison for Turkish LLMs", url: "https://huggingface.co/spaces/fatih-can/vibebench-tr" },
    ],
    done: [
      { t: "Nutuk dataset", url: "https://huggingface.co/datasets/fatih-can/nutuk" },
      { t: "MiniCPM 2B running on WebGPU", url: "https://huggingface.co/spaces/fatih-can/minicpm5-webgpu" },
      { t: "Kumru 2B abliteration", url: "https://huggingface.co/fatih-can/Kumru-2B-Abliterated" },
    ],
  },

  skills: {
    ai:     "LLM & RAG pipelines, ASR, TTS, fine-tuning, abliteration",
    serving:"llama.cpp, vLLM, GGUF quantization",
    data:   "Python, SQL, Postgres + pgvector, pricing & revenue models",
    web:    "TypeScript, Next.js",
  },

  education: [
    { school: "Boğaziçi University", degree: "B.A. Business Administration", period: "2018" },
    { school: "İstanbul Atatürk Fen Lisesi", degree: "", period: "" },
  ],

  certs: [
    { name: "Turkish Airlines Data Science Academy", period: "2022" },
  ],
};

if (typeof module !== "undefined") module.exports = CV;
