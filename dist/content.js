/* Edit this file to update your homepage. No build step is required.
 * Use null for links that should not be displayed. Sources are recorded in README.md.
 */
window.HOMEPAGE = {
  name: "Guiquan Sun",
  role: "Ph.D. Student",
  affiliation: "University of Connecticut",
  affiliationUrl: "https://uconn.edu/",
  email: "guiquan.sun@uconn.edu",
  scholar: "https://scholar.google.com/citations?user=STuxOsQAAAAJ&hl=en",
  github: "https://github.com/gqBond",
  cv: null,
  // Biography paragraphs accept text and optional links, without raw HTML.
  biography: [
    [
      { text: "I am a Ph.D. student at the " },
      { text: "University of Connecticut", href: "https://uconn.edu/" },
      { text: ", advised by " },
      { text: "Prof. Dongjin Song", href: "https://songdj.github.io/" },
      { text: "." }
    ],
    [
      { text: "My research interests lie in " },
      { text: "continual learning", strong: true },
      { text: ", " },
      { text: "reinforcement learning", strong: true },
      { text: ", and " },
      { text: "reasoning", strong: true },
      { text: ". My recent work studies how models retain knowledge as graph data evolve, and how generative reward models can provide better justifications for their judgments." }
    ],
    [{ text: "Previously, I received my B.S. from South China Agricultural University." }]
  ],
  topics: ["Continual learning", "Reinforcement learning", "Reasoning"],
  news: [
    { date: "2026-10", label: "Oct 2026", text: "Our preprint on decision certificate supervision for generative reward models is available.", paper: "decert" },
    { date: "2026-05", label: "May 2026", text: "We released DRIFT, a benchmark for task-free continual graph learning.", paper: "drift" },
    { date: "2025", label: "Fall 2025", text: "I started my Ph.D. at the University of Connecticut." }
  ],
  filters: ["All", "Language models", "Continual learning"],
  publications: [
    {
      id: "decert",
      title: "Judging the Justification: Decision Certificate Supervision for Generative Reward Models",
      authors: ["Guiquan Sun", "Bing Bai", "Martin Renqiang Min", "Dongjin Song"],
      year: 2026,
      venue: "arXiv preprint",
      topic: "Language models",
      image: "assets/decert.png",
      imageAlt: "Overview of DeCert: evaluating decision certificates and learning from rationale preferences",
      summary: "DeCert evaluates the validity and consistency of a model’s justifications, turning these assessments into preference supervision without reference explanations.",
      paper: "https://arxiv.org/abs/2610.27528",
      pdf: "https://arxiv.org/pdf/2610.27528",
      code: "https://github.com/UConn-DSIS/DeCert",
      arxiv: "2610.27528"
    },
    {
      id: "drift",
      title: "DRIFT: A Benchmark for Task-Free Continual Graph Learning with Continuous Distribution Shifts",
      authors: ["Guiquan Sun", "Xikun Zhang", "Jingchao Ni", "Dongjin Song"],
      year: 2026,
      venue: "arXiv preprint",
      topic: "Continual learning",
      image: "assets/drift.png",
      imageAlt: "DRIFT benchmark overview showing graph streams with different distribution transitions",
      summary: "A benchmark for learning from changing graph streams without known task boundaries, covering abrupt transitions and gradual distribution shifts.",
      paper: "https://arxiv.org/abs/2605.12998",
      pdf: "https://arxiv.org/pdf/2605.12998",
      code: "https://github.com/UConn-DSIS/DRIFT",
      arxiv: "2605.12998"
    },
    {
      id: "hero",
      title: "HERO: Preserving Structure and Semantics in Heterogeneous Continual Graph Learning",
      authors: ["Guiquan Sun", "Xikun Zhang", "Jingchao Ni", "Dongjin Song"],
      year: 2026,
      note: "First posted in 2025; revised in 2026",
      venue: "arXiv preprint",
      topic: "Continual learning",
      image: "assets/hero.png",
      imageAlt: "HERO framework combining heterogeneous graph replay, knowledge distillation, and adaptation",
      summary: "A framework that preserves structural and semantic knowledge in evolving heterogeneous graphs through context-aware replay and knowledge distillation.",
      paper: "https://arxiv.org/abs/2505.17458",
      pdf: "https://arxiv.org/pdf/2505.17458",
      code: "https://github.com/gqBond/HCGL",
      arxiv: "2505.17458"
    }
  ],
  education: [
    { institution: "University of Connecticut", degree: "Ph.D. student", date: "2025 – present", detail: "Advisor: Prof. Dongjin Song", url: "https://songdj.github.io/" },
    { institution: "South China Agricultural University", degree: "B.S.", date: "", detail: "" }
  ],
  updated: "December 2026"
};
