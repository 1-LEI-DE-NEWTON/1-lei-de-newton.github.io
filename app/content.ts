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
  url?: string;
  shots?: string[];
};

type Content = {
  htmlLang: string;
  meta: { title: string; description: string };
  nav: { experience: string; about: string; contact: string };
  langLabel: string;
  hero: { hello: string; title: string; text: string; ctaContact: string; ctaExperience: string };
  experience: { title: string; subtitle: string; cv: string; cvHref: string; jobs: Job[] };
  featured: {
    project: Project;
    steps: string[];
    caption: string;
    mock: { job: string; company: string; score: string; reasons: string[]; resume: string; status: string };
  };
  /** Cards shown inside the job where each one was built. */
  products: Project[];
  games: { title: string; projects: Project[] };
  research: Project;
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
    nav: { experience: "Experience & projects", about: "About", contact: "Contact" },
    langLabel: "Language",
    hero: {
      hello: "Hi, I'm Victor Castro",
      title: "Senior Software Engineer — Full-Stack, DevOps and applied AI",
      text: "I build B2B procurement and medical billing systems at LASIC. To process patient documents on local infrastructure, I fine-tuned a language model and cut extraction time by 34%. At CNPq, I led a team of five researchers and defined the architecture of an AI assistant for querying regulatory documents.",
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
            "Develop NestJS and FastAPI APIs and React interfaces for the B2B procurement and medical billing platforms, from data modeling to deployment.",
            "Designed and built the processing of PDFs, spreadsheets and images with OCR and models from six providers; a validation step checks extracted values against the source document and drops unmatched rows.",
            "To keep patient data on-premises, fine-tuned Qwen3-4B with SFT and LoRA/PEFT on distilled data: key F1 rose from 0.684 to 0.769 (+12%) and time for 20 documents fell from 32 to 21 minutes (−34%).",
            "Compared 14 architectures for TUSS medical procedure matching on 753 physician-labeled queries; on the hardest ones accuracy went from 2.67% to 30.67%. Shipped a modality ranking fix to production.",
            "Matched products across catalogs by combining vector, lexical and fuzzy search with pgvector and reranking. Chose the exact index after measuring 100% recall at 2–3 ms, versus 97% with HNSW.",
            "Automated runner selection in GitHub Actions based on available quota: eliminated overage costs and made the optimized jobs about 31% shorter.",
            "After outages of up to 12 days, migrated development and staging environments to Oracle Cloud ARM with no data loss or added cost.",
            "Centralized monitoring of 9 servers and 28 targets over Tailscale, with 18 alerts and 4 dashboards in OpenTelemetry, Prometheus, Grafana, Loki and Tempo.",
            "Diagnosed slow queries with EXPLAIN ANALYZE and fixed indexes and queries in critical operations.",
            "Fixed race conditions with idempotency and fingerprint-based locks, with async processing on Redis and BullMQ and multicloud environments on AWS and Oracle Cloud with Docker Swarm.",
          ],
          tags: ["NestJS", "FastAPI", "React", "PostgreSQL", "pgvector", "LoRA/PEFT", "Docker Swarm", "GitHub Actions", "Grafana"],
        },
        {
          company: "SAACI Labs",
          logo: "/logos/saaci.svg",
          blurb: "Independent software studio building AI products and deploying them alongside clients.",
          role: "Founder & Forward Deployed Engineer",
          period: "03/2026 – Present",
          place: "Fortaleza, Brazil · Remote",
          bullets: [
            "Built JobMatcher with NestJS, React, PostgreSQL and pgvector: ~56,000 jobs from 11 sources, ~47,000 matches and 800+ assisted applications.",
            "Created ChegaLá, a routing system with an offline-first Android app (17 deliveries in about 35 minutes in the field test), and automated address capture, removing 40–90 minutes of typing per route for about 6 couriers.",
            "Built Sender, a per-business configurable WhatsApp agent for bookings, orders and Pix charges, with BullMQ queues of up to 75 messages/s, backoff, load balancing across instances and AES-256-GCM encrypted credentials.",
            "Created Radar, which monitors 28 public sources daily and matches opportunities to company profiles.",
            "Standardized repositories with SAACI DevKit and operate services on VPS, Docker Swarm and GitHub Actions.",
          ],
          tags: ["NestJS", "React", "PostgreSQL", "BullMQ", "Android", "LLM agents"],
        },
        {
          company: "CNPq",
          logo: "/logos/cnpq.png",
          blurb: "Research project building an AI assistant over regulatory and organizational documents, with open models on-premises.",
          role: "AI Engineer",
          period: "09/2025 – 12/2026",
          place: "Brazil · Remote",
          bullets: [
            "Led 5 researchers in architecture, planning and code review of an AI assistant for regulatory and organizational documents, with open models running on-premises.",
            "Built retrieval with BGE-M3, FAISS, BM25, reciprocal rank fusion and a cross-encoder reranker: across 16 controlled experiments, MRR rose from 0.374 to 0.835 and Precision@1 from 13.5% to 77.1% (MRR 0.808 validated on 2,679 questions).",
            "Calibrated RAGAS against human ratings: acceptable answers went from 61.2% to 75.5%, reaching the 80% target on a new 150-question sample.",
            "Reached 97.9% recall@30 and cut benchmark time by 53% (87 to 41 minutes).",
            "Built the web and WhatsApp gateway with NestJS, React and Evolution API, with conversation memory, guardrails and human evaluation of answers.",
          ],
          tags: ["Python", "RAG", "BGE-M3", "FAISS", "BM25", "RAGAS", "Ollama", "NestJS"],
        },
        {
          company: "GT Group",
          logo: "/logos/gtgroup.png",
          blurb: "Consulting firm specialized in innovation tax incentives (Lei do Bem) and R&D funding.",
          role: "Scientific Consultant & Data Engineer | ETL & Automation",
          period: "04/2023 – 03/2024",
          place: "Brazil · Remote",
          bullets: [
            "Cut financial and tax data cleaning time by over 99%, from 2–3 days per analyst to seconds, with pipelines in Python, VBA and MySQL.",
            "Turned scripts into a module of the internal platform, later migrated to an in-house Python engine, and wrote technical and scientific documentation for Lei do Bem projects.",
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
            "Developed and maintained the institutional intranet and administrative integrations with C#, .NET 6/7, Entity Framework and REST APIs.",
            "Designed and built on my own a WPA2-Enterprise (802.1X) network with authentication, authorization and audit APIs, adopted in production by the campus.",
          ],
          tags: ["C#", ".NET", "Entity Framework", "REST APIs"],
        },
      ],
    },
    featured: {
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
    products: [
      {
        name: "ChegaLá",
        url: "https://chegala.saacilabs.com/",
        tagline: "Delivery operations · Android",
        description:
          "Route planning, dispatch and an offline-first Android courier app with geolocated proof of delivery, built from first commit to field test in 14 days.",
        metrics: [
          ["Build to field test", "14 days"],
          ["Field test", "17 deliveries / ~35 min"],
        ],
        tags: ["NestJS", "React", "Android", "OSRM", "PostgreSQL"],
      },
      {
        name: "Sender",
        url: "https://sender.saacilabs.com/",
        tagline: "WhatsApp & AI",
        description:
          "AI agents on WhatsApp that answer, book, close orders and charge via Pix.",
        metrics: [["Queue", "up to 75 msg/s"]],
        tags: ["NestJS", "BullMQ", "LLMs", "Pix"],
      },
      {
        name: "Radar",
        url: "https://radar.saacilabs.com/",
        tagline: "Opportunities",
        description:
          "Tracks funding calls and software tenders, scores each against the company profile and sends matches by email.",
        metrics: [["Sources per day", "28"]],
        tags: ["Collection", "Scoring", "Email"],
      },
      {
        name: "MoneyMapper",
        url: "https://moneymapper.saacilabs.com/",
        tagline: "Finance",
        description:
          "Financial dashboard that imports statements, categorizes spending with AI and tracks trends.",
        metrics: [],
        tags: ["Statements", "AI", "Dashboard"],
      },
    ],
    research: {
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
    games: {
      title: "Games",
      projects: [
        {
          name: "Fishy Business",
          url: "https://saacilabs.com/fishy-business.html",
          tagline: "Merge game",
          description:
            "In a fishing village, someone is swapping the catch for rubber fish. Merge identical items, fill orders and rebuild your pier. In Portuguese.",
          metrics: [["Levels", "24"], ["Chapters", "2"]],
          tags: ["Browser", "Mobile", "Desktop"],
          shots: ["/games/f-board.webp", "/games/f-cais.webp", "/games/f-map.webp"],
        },
        {
          name: "Wilder Quest",
          url: "https://saacilabs.com/wilder-quest.html",
          tagline: "Collectible tactical RPG",
          description:
            "Gather partners, build a team of four and plan each turn across five regions. In Portuguese.",
          metrics: [["Partners", "53"], ["Regions", "5"]],
          tags: ["Browser", "Mobile", "Desktop"],
          shots: ["/games/w-combate.webp", "/games/w-colecao.webp", "/games/w-expedicao.webp"],
        },
        {
          name: "Pivot Inc.",
          url: "https://saacilabs.com/pivot-inc.html",
          tagline: "Startup tycoon",
          description:
            "Start a company in a garage, hire the team, launch products and reach headquarters without running out of cash. The team keeps working while the game is closed. In Portuguese.",
          metrics: [["Stages", "4"], ["Roles", "15"]],
          tags: ["Browser", "Mobile", "Desktop"],
          shots: ["/games/p-sala.webp", "/games/p-equipe.webp", "/games/p-carta.webp"],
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
    nav: { experience: "Experiência e projetos", about: "Sobre", contact: "Contato" },
    langLabel: "Idioma",
    hero: {
      hello: "Oi, eu sou o Victor Castro",
      title: "Engenheiro de Software Sênior — Full-Stack, DevOps e IA aplicada",
      text: "Desenvolvo sistemas de compras B2B e faturamento médico no LASIC. Para processar documentos de pacientes na infraestrutura local, ajustei um modelo de linguagem e reduzi o tempo de extração em 34%. No CNPq, liderei uma equipe de cinco pesquisadores e defini a arquitetura de um assistente de IA para consultar documentos regulatórios.",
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
            "Desenvolvo APIs em NestJS e FastAPI e interfaces em React para as plataformas de compras B2B e faturamento médico, da modelagem dos dados à implantação.",
            "Projetei e implementei o processamento de PDFs, planilhas e imagens com OCR e modelos de seis provedores; uma validação compara os valores extraídos com o documento original e remove linhas sem correspondência.",
            "Para manter dados de pacientes on-premises, ajustei o Qwen3-4B com SFT e LoRA/PEFT sobre dados destilados: o key F1 subiu de 0,684 para 0,769 (+12%) e o tempo em 20 documentos caiu de 32 para 21 minutos (−34%).",
            "Comparei 14 arquiteturas para matching de procedimentos TUSS em 753 consultas rotuladas por médicos; nas mais difíceis, a acurácia passou de 2,67% para 30,67%. Levei uma correção de ranqueamento por modalidade à produção.",
            "Para associar produtos de catálogos diferentes, combinei busca vetorial, léxica e aproximada com pgvector e reordenação. Escolhi o índice exato após medir 100% de recall em 2–3 ms, contra 97% com HNSW.",
            "Automatizei a seleção de servidores no GitHub Actions conforme a cota disponível: eliminei os custos com minutos excedentes e reduzi em cerca de 31% a duração das tarefas otimizadas.",
            "Após interrupções de até 12 dias, migrei os ambientes de desenvolvimento e homologação para Oracle Cloud ARM, sem perda de dados ou custo adicional.",
            "Centralizei o monitoramento de 9 servidores e 28 alvos via Tailscale, com 18 alertas e 4 painéis em OpenTelemetry, Prometheus, Grafana, Loki e Tempo.",
            "Diagnostiquei consultas lentas com EXPLAIN ANALYZE e corrigi índices e consultas de operações críticas.",
            "Resolvi condições de corrida com idempotência e locks baseados em fingerprints, com processamento assíncrono em Redis e BullMQ e ambientes multicloud em AWS e Oracle Cloud com Docker Swarm.",
          ],
          tags: ["NestJS", "FastAPI", "React", "PostgreSQL", "pgvector", "LoRA/PEFT", "Docker Swarm", "GitHub Actions", "Grafana"],
        },
        {
          company: "SAACI Labs",
          logo: "/logos/saaci.svg",
          blurb: "Estúdio independente de software que constrói produtos de IA e os implanta junto aos clientes.",
          role: "Founder & Forward Deployed Engineer",
          period: "03/2026 – Atual",
          place: "Fortaleza · Remoto",
          bullets: [
            "Desenvolvi o JobMatcher com NestJS, React, PostgreSQL e pgvector: cerca de 56 mil vagas de 11 fontes, 47 mil correspondências e mais de 800 candidaturas assistidas.",
            "Criei o ChegaLá, sistema de roteirização com app Android offline-first (17 entregas em cerca de 35 minutos no teste de campo), e automatizei a captura de endereços, eliminando 40–90 minutos de digitação por rota para cerca de 6 entregadores.",
            "Desenvolvi o Sender, agente de WhatsApp configurável por negócio para agendamentos, pedidos e cobranças Pix, com filas BullMQ de até 75 mensagens/s, backoff, balanceamento entre instâncias e credenciais cifradas com AES-256-GCM.",
            "Criei o Radar, que monitora 28 fontes públicas por dia e associa oportunidades a perfis de empresas.",
            "Padronizei repositórios com o SAACI DevKit e opero serviços em VPS, Docker Swarm e GitHub Actions.",
          ],
          tags: ["NestJS", "React", "PostgreSQL", "BullMQ", "Android", "Agentes de LLM"],
        },
        {
          company: "CNPq",
          logo: "/logos/cnpq.png",
          blurb: "Projeto de pesquisa de um assistente de IA sobre documentos regulatórios e organizacionais, com modelos abertos on-premises.",
          role: "AI Engineer",
          period: "09/2025 – 12/2026",
          place: "Remoto",
          bullets: [
            "Liderei 5 pesquisadores em arquitetura, planejamento e code review de um assistente de IA para documentos regulatórios e organizacionais, com modelos abertos executados on-premises.",
            "Estruturei a recuperação com BGE-M3, FAISS, BM25, reciprocal rank fusion e cross-encoder reranker: em 16 experimentos controlados, o MRR subiu de 0,374 para 0,835 e a Precision@1 de 13,5% para 77,1% (MRR 0,808 na validação com 2.679 perguntas).",
            "Calibrei o RAGAS com avaliações humanas: respostas aceitáveis de 61,2% para 75,5%, atingindo a meta de 80% em uma nova amostra de 150 perguntas.",
            "Alcancei 97,9% de recall@30 e reduzi em 53% o tempo do benchmark (87 para 41 minutos).",
            "Construí o gateway web e WhatsApp com NestJS, React e Evolution API, com memória de conversa, guardrails e avaliação humana das respostas.",
          ],
          tags: ["Python", "RAG", "BGE-M3", "FAISS", "BM25", "RAGAS", "Ollama", "NestJS"],
        },
        {
          company: "GT Group",
          logo: "/logos/gtgroup.png",
          blurb: "Consultoria em incentivos fiscais à inovação (Lei do Bem) e fomento a P&D.",
          role: "Scientific Consultant & Data Engineer | ETL & Automation",
          period: "04/2023 – 03/2024",
          place: "Remoto",
          bullets: [
            "Reduzi em mais de 99% o tempo de limpeza de dados financeiros e fiscais, de 2–3 dias por analista para segundos, com pipelines em Python, VBA e MySQL.",
            "Transformei scripts em módulo da plataforma interna, depois migrado para motor próprio em Python, e escrevi documentação técnica e científica para projetos da Lei do Bem.",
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
            "Desenvolvi e mantive a intranet institucional e integrações administrativas com C#, .NET 6/7, Entity Framework e APIs REST.",
            "Projetei e implementei sozinho uma rede WPA2-Enterprise (802.1X) com APIs de autenticação, autorização e auditoria, adotada em produção pelo campus.",
          ],
          tags: ["C#", ".NET", "Entity Framework", "APIs REST"],
        },
      ],
    },
    featured: {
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
    products: [
      {
        name: "ChegaLá",
        url: "https://chegala.saacilabs.com/",
        tagline: "Operação de entregas · Android",
        description:
          "Roteirização, despacho e app Android offline-first para entregadores com comprovação geolocalizada, do primeiro commit ao teste em campo em 14 dias.",
        metrics: [
          ["Do zero ao campo", "14 dias"],
          ["Teste em campo", "17 entregas / ~35 min"],
        ],
        tags: ["NestJS", "React", "Android", "OSRM", "PostgreSQL"],
      },
      {
        name: "Sender",
        url: "https://sender.saacilabs.com/",
        tagline: "WhatsApp e IA",
        description:
          "Agentes de IA no WhatsApp que atendem, agendam, fecham pedidos e cobram por Pix.",
        metrics: [["Fila", "até 75 msg/s"]],
        tags: ["NestJS", "BullMQ", "LLMs", "Pix"],
      },
      {
        name: "Radar",
        url: "https://radar.saacilabs.com/",
        tagline: "Oportunidades",
        description:
          "Acompanha editais de fomento e licitações de software, pontua cada um contra o perfil da empresa e avisa por e-mail.",
        metrics: [["Fontes por dia", "28"]],
        tags: ["Coleta", "Scoring", "E-mail"],
      },
      {
        name: "MoneyMapper",
        url: "https://moneymapper.saacilabs.com/",
        tagline: "Finanças",
        description:
          "Painel financeiro que importa extratos, categoriza gastos com IA e acompanha tendências.",
        metrics: [],
        tags: ["Extratos", "IA", "Dashboard"],
      },
    ],
    research: {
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
    games: {
      title: "Jogos",
      projects: [
        {
          name: "Fishy Business",
          url: "https://saacilabs.com/fishy-business.html",
          tagline: "Jogo de juntar itens",
          description:
            "Numa vila de pescadores, alguém anda trocando o pescado por peixe de borracha. Junte itens iguais, atenda os pedidos e reconstrua o seu cais.",
          metrics: [["Fases", "24"], ["Capítulos", "2"]],
          tags: ["Navegador", "Celular", "Desktop"],
          shots: ["/games/f-board.webp", "/games/f-cais.webp", "/games/f-map.webp"],
        },
        {
          name: "Wilder Quest",
          url: "https://saacilabs.com/wilder-quest.html",
          tagline: "RPG tático de coleção",
          description:
            "Reúna parceiros, monte uma equipe de quatro e planeje cada turno, por cinco regiões até as Grutas do Eco.",
          metrics: [["Parceiros", "53"], ["Regiões", "5"]],
          tags: ["Navegador", "Celular", "Desktop"],
          shots: ["/games/w-combate.webp", "/games/w-colecao.webp", "/games/w-expedicao.webp"],
        },
        {
          name: "Pivot Inc.",
          url: "https://saacilabs.com/pivot-inc.html",
          tagline: "Simulação de startup",
          description:
            "Abra uma startup na garagem, contrate a equipe, lance produtos e chegue à sede sem deixar o caixa zerar. A equipe trabalha até com o jogo fechado.",
          metrics: [["Fases", "4"], ["Cargos", "15"]],
          tags: ["Navegador", "Celular", "Desktop"],
          shots: ["/games/p-sala.webp", "/games/p-equipe.webp", "/games/p-carta.webp"],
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
