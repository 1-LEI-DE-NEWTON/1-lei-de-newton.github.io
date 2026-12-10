export type Lang = "en" | "pt";
export const langs: Lang[] = ["en", "pt"];

export type Job = {
  company: string;
  blurb: string;
  role: string;
  period: string;
  place: string;
  bullets: string[];
  tags: string[];
  logo?: string;
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  metrics: [string, string][];
  tags: string[];
};

type Content = {
  htmlLang: string;
  meta: { title: string; description: string };
  nav: { experience: string; projects: string; about: string; contact: string };
  langLabel: string;
  hero: { hello: string; title: string; text: string; ctaContact: string; ctaExperience: string };
  experience: { title: string; subtitle: string; cv: string; cvHref: string; jobs: Job[] };
  featured: {
    label: string;
    subtitle: string;
    project: Project;
    steps: string[];
    caption: string;
    mock: { job: string; company: string; score: string; reasons: string[]; resume: string; status: string };
  };
  others: { title: string; projects: Project[] };
  about: { title: string; paragraphs: string[] };
  contact: { title: string; text: string };
  footer: string;
};

const email = "victor.guilherme.dev@gmail.com";
export const links = {
  email: `mailto:${email}`,
  emailText: email,
  linkedin: "https://www.linkedin.com/in/p-vga1",
  github: "https://github.com/1-LEI-DE-NEWTON",
};

export const content: Record<Lang, Content> = {
  en: {
    htmlLang: "en",
    meta: {
      title: "Victor Castro — AI Engineer & Senior Software Engineer",
      description:
        "AI Engineer and Senior Software Engineer (Full-Stack & DevOps): LLM agents, RAG, fine-tuning, NestJS, React and Docker Swarm.",
    },
    nav: { experience: "Experience", projects: "Projects", about: "About", contact: "Contact" },
    langLabel: "Language",
    hero: {
      hello: "Hi, I'm Victor Castro",
      title: "AI Engineer & Senior Software Engineer",
      text: "I build LLM agents, RAG and fine-tuned models, and the full-stack products and infrastructure that put them in production. 5+ years across the food industry, applied research and govtech, based in Fortaleza, Brazil.",
      ctaContact: "Get in touch",
      ctaExperience: "See experience",
    },
    experience: {
      title: "Experience",
      subtitle: "Results first: what changed, by how much, and how.",
      cv: "Resume (PDF)",
      cvHref: "/cv/Victor-Castro-CV-EN.pdf",
      jobs: [
        {
          company: "M. Dias Branco",
          logo: "/logos/mdias.png",
          blurb: "One of Brazil's largest food companies and the national leader in pasta and biscuits.",
          role: "AI Engineer",
          period: "12/2026 – Present",
          place: "Fortaleza, Brazil · Hybrid",
          bullets: [
            "Develop LLM agents and RAG solutions with vector search (FAISS) in Python and LangChain for internal business processes.",
            "Build process automations with BotCity, integrating AI agents into operational workflows.",
            "Deliver with AI-assisted coding and Spec-Driven Development, from specification to deployment.",
          ],
          tags: ["Python", "LangChain", "RAG", "FAISS", "BotCity", "LLM agents"],
        },
        {
          company: "LASIC — IFCE",
          logo: "/logos/lasic.png",
          blurb: "A research and technology center within a Brazilian Federal Institute, building software and AI solutions for public and private partners.",
          role: "Senior Software Engineer | Full-Stack & DevOps",
          period: "04/2024 – Present",
          place: "Maracanaú, Brazil · Remote",
          bullets: [
            "Improved local LLM extraction quality by 12% (key F1 0.684 → 0.769) and cut processing time by 34% by fine-tuning Qwen3-4B with SFT and LoRA/PEFT on data distilled from a cloud teacher model.",
            "Built the document extraction engine of a medical billing reconciliation platform (PDF, CSV, Excel, OCR) with LLMs across six providers and numeric grounding.",
            "Raised accuracy on the hardest medical procedure matching queries from 2.67% to 30.67% by benchmarking 14 retrieval architectures against 753 physician-labeled queries.",
            "Eliminated 100% of paid CI overage costs and made jobs ~31% faster with a quota-aware runner selector; migrated workloads to Oracle Cloud with zero data loss and built observability from scratch.",
          ],
          tags: ["NestJS", "FastAPI", "React", "PostgreSQL", "pgvector", "LoRA/PEFT", "Docker Swarm", "GitHub Actions", "Grafana"],
        },
        {
          company: "CNPq",
          logo: "/logos/cnpq.png",
          blurb: "Research project building an AI assistant over regulatory and organizational documents, with open models on-premises.",
          role: "Lead Research Developer | AI Engineering",
          period: "09/2025 – 12/2026",
          place: "Brazil · Remote",
          bullets: [
            "Increased retrieval MRR by 123% (0.374 → 0.835) and Precision@1 from 13.5% to 77.1% through 16 controlled ablation experiments, validated on 2,679 questions.",
            "Raised acceptable answers from 61.2% to 75.5% by calibrating RAGAS against human labels, reaching the 80% target on a new 150-question set.",
            "Led 5 researchers and built the BGE-M3 + FAISS + BM25 + RRF + reranker pipeline (97.9% recall@30) and its web/WhatsApp gateway.",
          ],
          tags: ["Python", "RAG", "BGE-M3", "FAISS", "BM25", "RAGAS", "Ollama", "NestJS"],
        },
        {
          company: "SAACI Labs",
          logo: "/logos/saaci.svg",
          blurb: "Independent software studio building AI products and deploying them alongside clients.",
          role: "Founder & Forward Deployed Engineer",
          period: "03/2026 – Present",
          place: "Fortaleza, Brazil · Remote",
          bullets: [
            "Built JobMatcher: ~56,000 jobs collected from 11 sources, ~47,000 matches scored and 800+ applications processed.",
            "Built Sender, a WhatsApp service agent that books appointments, closes orders and issues Pix charges, on a resilient BullMQ queue.",
            "Built ChegaLá (delivery operations with an offline-first Android app, field-tested in 14 days) and Radar (28 public sources monitored daily).",
          ],
          tags: ["NestJS", "React", "PostgreSQL", "BullMQ", "Android", "LLM agents"],
        },
        {
          company: "GT Group",
          logo: "/logos/gtgroup.png",
          blurb: "Consulting firm specialized in innovation tax incentives (Lei do Bem) and R&D funding.",
          role: "Scientific Consultant & Data Engineer | ETL & Automation",
          period: "04/2023 – 03/2024",
          place: "Brazil · Remote",
          bullets: [
            "Cut data cleaning time by over 99% (from 2–3 days per analyst to seconds) with ETL pipelines in Python, VBA and MySQL, later turned into a module of the internal platform.",
          ],
          tags: ["Python", "ETL", "MySQL", "VBA"],
        },
        {
          company: "NDS — IFCE",
          logo: "/logos/nds.png",
          blurb: "A software development center within a Brazilian Federal Institute, delivering systems for the institution.",
          role: "Backend Developer | Intern",
          period: "09/2022 – 04/2023",
          place: "Maracanaú, Brazil · On-site",
          bullets: [
            "Built intranet systems and integrations in C#/.NET, and a WPA2-Enterprise (802.1X) network with AAA APIs adopted by the campus.",
          ],
          tags: ["C#", ".NET", "Entity Framework", "REST APIs"],
        },
      ],
    },
    featured: {
      label: "Featured project",
      subtitle: "Built and operated end to end, in production.",
      project: {
        name: "JobMatcher",
        tagline: "Job matching and assisted applications",
        description:
          "Collects jobs from 11 sources, removes cross-source duplicates, scores each job against the candidate profile with embeddings and hard filters, tailors the resume per job with a grounding check against what the candidate actually did, and submits applications through a browser extension with a human approval step.",
        metrics: [
          ["Jobs collected", "~56k"],
          ["Sources", "11"],
          ["Matches scored", "~47k"],
          ["Applications", "800+"],
        ],
        tags: ["NestJS", "React", "PostgreSQL", "pgvector", "BullMQ", "LLMs", "Browser extension", "Docker"],
      },
      steps: ["Collect", "Deduplicate", "Embed", "Score", "Tailor resume", "Apply"],
      caption: "Illustrative example",
      mock: {
        job: "Senior AI Engineer",
        company: "Remote · Full-time",
        score: "92",
        reasons: ["RAG and LLM agents in production", "NestJS + PostgreSQL stack", "Remote, within salary range"],
        resume: "Resume tailored · 0 ungrounded claims",
        status: "Waiting for your approval",
      },
    },
    others: {
      title: "Other projects",
      projects: [
        {
          name: "On-prem RAG assistant",
          tagline: "Research · open models, local GPU",
          description:
            "Hybrid retrieval with BGE-M3, FAISS, BM25, rank fusion and a cross-encoder reranker over regulatory documents, evaluated with RAGAS calibrated against human labels.",
          metrics: [
            ["MRR", "0.374 → 0.835"],
            ["Precision@1", "13.5% → 77.1%"],
            ["Acceptable answers", "80%"],
          ],
          tags: ["Python", "FAISS", "BM25", "RAGAS", "Ollama"],
        },
        {
          name: "ChegaLá",
          tagline: "Delivery operations · Android",
          description:
            "Route planning, dispatch and an offline-first Android courier app with geolocated proof of delivery, built from first commit to field test in 14 days.",
          metrics: [
            ["Build to field test", "14 days"],
            ["Field test", "17 deliveries / ~35 min"],
          ],
          tags: ["NestJS", "React", "Android", "OSRM", "PostgreSQL"],
        },
      ],
    },
    about: {
      title: "About me",
      paragraphs: [
        "I graduated in Computer Science at IFCE and started out on networks and back-end systems, before moving to applied AI: retrieval, evaluation, fine-tuning and agents.",
        "I like to measure before changing things. Most of what I'm proud of started with a number that looked wrong: a ranking metric, an LLM judge that disagreed with humans, a CPU gauge that was really I/O wait.",
        "Most of my work lives in private repositories, so the experience above is written as results you can ask me about.",
      ],
    },
    contact: { title: "Contact", text: "Open to conversations about AI engineering, RAG and full-stack roles." },
    footer: "Victor Castro",
  },
  pt: {
    htmlLang: "pt-BR",
    meta: {
      title: "Victor Castro — AI Engineer e Senior Software Engineer",
      description:
        "AI Engineer e Senior Software Engineer (Full-Stack & DevOps): agentes de LLM, RAG, fine-tuning, NestJS, React e Docker Swarm.",
    },
    nav: { experience: "Experiência", projects: "Projetos", about: "Sobre", contact: "Contato" },
    langLabel: "Idioma",
    hero: {
      hello: "Oi, eu sou o Victor Castro",
      title: "AI Engineer e Senior Software Engineer",
      text: "Construo agentes de LLM, RAG e modelos com fine-tuning, e os produtos full-stack e a infraestrutura que os colocam em produção. Mais de 5 anos entre indústria de alimentos, pesquisa aplicada e govtech, em Fortaleza.",
      ctaContact: "Fale comigo",
      ctaExperience: "Ver experiência",
    },
    experience: {
      title: "Experiência",
      subtitle: "Resultado primeiro: o que mudou, quanto e como.",
      cv: "Currículo (PDF)",
      cvHref: "/cv/Victor-Castro-Curriculo-PT.pdf",
      jobs: [
        {
          company: "M. Dias Branco",
          logo: "/logos/mdias.png",
          blurb: "Uma das maiores empresas de alimentos do Brasil e líder nacional em massas e biscoitos.",
          role: "AI Engineer",
          period: "12/2026 – Atual",
          place: "Fortaleza · Híbrido",
          bullets: [
            "Desenvolvo agentes de LLM e soluções RAG com busca vetorial (FAISS) em Python e LangChain para processos internos.",
            "Construo automações de processos com BotCity, integrando agentes de IA aos fluxos operacionais.",
            "Entrego com codificação assistida por IA e Spec-Driven Development, da especificação ao deploy.",
          ],
          tags: ["Python", "LangChain", "RAG", "FAISS", "BotCity", "Agentes de LLM"],
        },
        {
          company: "LASIC — IFCE",
          logo: "/logos/lasic.png",
          blurb: "Centro de pesquisa e tecnologia de um Instituto Federal brasileiro, que desenvolve soluções de software e IA para parceiros públicos e privados.",
          role: "Senior Software Engineer | Full-Stack & DevOps",
          period: "04/2024 – Atual",
          place: "Maracanaú · Remoto",
          bullets: [
            "Melhorei em 12% a qualidade de extração de um LLM local (key F1 0,684 → 0,769) e reduzi em 34% o tempo de processamento com fine-tuning do Qwen3-4B via SFT e LoRA/PEFT sobre dados destilados de um modelo professor.",
            "Construí o motor de extração de documentos de uma plataforma de conciliação de faturamento médico (PDF, CSV, Excel, OCR) com LLMs de seis provedores e verificação numérica.",
            "Elevei de 2,67% para 30,67% a acurácia nas consultas mais difíceis de matching de procedimentos médicos, comparando 14 arquiteturas contra 753 consultas rotuladas por médicos.",
            "Eliminei 100% do custo com minutos excedentes de CI e deixei jobs ~31% mais rápidos com um seletor de runners por cota; migrei os ambientes para Oracle Cloud sem perda de dados e implantei observabilidade do zero.",
          ],
          tags: ["NestJS", "FastAPI", "React", "PostgreSQL", "pgvector", "LoRA/PEFT", "Docker Swarm", "GitHub Actions", "Grafana"],
        },
        {
          company: "CNPq",
          logo: "/logos/cnpq.png",
          blurb: "Projeto de pesquisa de um assistente de IA sobre documentos regulatórios e organizacionais, com modelos abertos on-premises.",
          role: "Lead Research Developer | AI Engineering",
          period: "09/2025 – 12/2026",
          place: "Remoto",
          bullets: [
            "Aumentei em 123% o MRR da recuperação (0,374 → 0,835) e a Precision@1 de 13,5% para 77,1% com 16 experimentos de ablação, validados em 2.679 perguntas.",
            "Elevei as respostas aceitáveis de 61,2% para 75,5% calibrando o RAGAS com rótulos humanos, atingindo a meta de 80% em um novo conjunto de 150 perguntas.",
            "Liderei 5 pesquisadores e construí o pipeline BGE-M3 + FAISS + BM25 + RRF + reranker (97,9% de recall@30) e o gateway web/WhatsApp.",
          ],
          tags: ["Python", "RAG", "BGE-M3", "FAISS", "BM25", "RAGAS", "Ollama", "NestJS"],
        },
        {
          company: "SAACI Labs",
          logo: "/logos/saaci.svg",
          blurb: "Estúdio independente de software que constrói produtos de IA e os implanta junto aos clientes.",
          role: "Founder & Forward Deployed Engineer",
          period: "03/2026 – Atual",
          place: "Fortaleza · Remoto",
          bullets: [
            "Construí o JobMatcher: ~56 mil vagas coletadas de 11 fontes, ~47 mil matches calculados e mais de 800 candidaturas processadas.",
            "Construí o Sender, agente de atendimento no WhatsApp que agenda horários, fecha pedidos e gera cobranças Pix, sobre uma fila resiliente em BullMQ.",
            "Construí o ChegaLá (operação de entregas com app Android offline-first, testado em campo em 14 dias) e o Radar (28 fontes públicas monitoradas por dia).",
          ],
          tags: ["NestJS", "React", "PostgreSQL", "BullMQ", "Android", "Agentes de LLM"],
        },
        {
          company: "GT Group",
          logo: "/logos/gtgroup.png",
          blurb: "Consultoria em incentivos fiscais à inovação (Lei do Bem) e fomento a P&D.",
          role: "Scientific Consultant & Data Engineer | ETL & Automation",
          period: "04/2023 – 03/2024",
          place: "Remoto",
          bullets: [
            "Reduzi em mais de 99% o tempo de limpeza de dados (de 2–3 dias por analista para segundos) com pipelines de ETL em Python, VBA e MySQL, depois transformados em módulo da plataforma interna.",
          ],
          tags: ["Python", "ETL", "MySQL", "VBA"],
        },
        {
          company: "NDS — IFCE",
          logo: "/logos/nds.png",
          blurb: "Núcleo de desenvolvimento de software de um Instituto Federal brasileiro, que entrega sistemas para a instituição.",
          role: "Backend Developer | Estágio",
          period: "09/2022 – 04/2023",
          place: "Maracanaú · Presencial",
          bullets: [
            "Desenvolvi sistemas de intranet e integrações em C#/.NET e uma rede WPA2-Enterprise (802.1X) com APIs AAA adotada pelo campus.",
          ],
          tags: ["C#", ".NET", "Entity Framework", "APIs REST"],
        },
      ],
    },
    featured: {
      label: "Projeto em destaque",
      subtitle: "Construído e operado de ponta a ponta, em produção.",
      project: {
        name: "JobMatcher",
        tagline: "Matching de vagas e candidatura assistida",
        description:
          "Coleta vagas de 11 fontes, remove duplicatas entre fontes, pontua cada vaga contra o perfil com embeddings e filtros, adapta o currículo por vaga com verificação contra o que o candidato de fato fez e envia a candidatura por uma extensão de navegador, com aprovação humana.",
        metrics: [
          ["Vagas coletadas", "~56 mil"],
          ["Fontes", "11"],
          ["Matches", "~47 mil"],
          ["Candidaturas", "800+"],
        ],
        tags: ["NestJS", "React", "PostgreSQL", "pgvector", "BullMQ", "LLMs", "Extensão de navegador", "Docker"],
      },
      steps: ["Coleta", "Deduplicação", "Embedding", "Score", "Currículo adaptado", "Candidatura"],
      caption: "Exemplo ilustrativo",
      mock: {
        job: "Senior AI Engineer",
        company: "Remoto · Tempo integral",
        score: "92",
        reasons: ["RAG e agentes de LLM em produção", "Stack NestJS + PostgreSQL", "Remoto, dentro da faixa salarial"],
        resume: "Currículo adaptado · 0 afirmações sem lastro",
        status: "Aguardando sua aprovação",
      },
    },
    others: {
      title: "Outros projetos",
      projects: [
        {
          name: "Assistente RAG on-premises",
          tagline: "Pesquisa · modelos abertos, GPU local",
          description:
            "Recuperação híbrida com BGE-M3, FAISS, BM25, fusão de rankings e cross-encoder reranker sobre documentos regulatórios, avaliada com RAGAS calibrado com rótulos humanos.",
          metrics: [
            ["MRR", "0,374 → 0,835"],
            ["Precision@1", "13,5% → 77,1%"],
            ["Respostas aceitáveis", "80%"],
          ],
          tags: ["Python", "FAISS", "BM25", "RAGAS", "Ollama"],
        },
        {
          name: "ChegaLá",
          tagline: "Operação de entregas · Android",
          description:
            "Roteirização, despacho e app Android offline-first para entregadores com comprovação geolocalizada, do primeiro commit ao teste em campo em 14 dias.",
          metrics: [
            ["Do zero ao campo", "14 dias"],
            ["Teste em campo", "17 entregas / ~35 min"],
          ],
          tags: ["NestJS", "React", "Android", "OSRM", "PostgreSQL"],
        },
      ],
    },
    about: {
      title: "Sobre mim",
      paragraphs: [
        "Sou bacharel em Ciência da Computação pelo IFCE. Comecei por redes e back-end e fui para IA aplicada: recuperação de informação, avaliação, fine-tuning e agentes.",
        "Gosto de medir antes de mudar. Quase tudo de que me orgulho começou com um número que parecia errado: uma métrica de ranking, um juiz de LLM que discordava dos humanos, um gráfico de CPU que na verdade era espera de disco.",
        "A maior parte do meu trabalho fica em repositórios privados, por isso a experiência acima está escrita como resultados sobre os quais você pode me perguntar.",
      ],
    },
    contact: { title: "Contato", text: "Aberto a conversas sobre engenharia de IA, RAG e vagas full-stack." },
    footer: "Victor Castro",
  },
};
