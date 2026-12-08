// =====================================================================
// CONFIGURAÇÃO PESSOAL — edite aqui seus contatos, foto e currículo.
// =====================================================================

export const site = {
  name: "Gustavo Franchi Ruiz",
  initials: "GFR",
  url: "https://www.gustavofranchiruiz.com.br",
  email: "contato@gustavofranchiruiz.com.br",

  // WhatsApp: só números, com 55 + DDD + número. Vazio = o link some.
  whatsapp: "5519992291680",

  location: { city: "Americana", region: "SP", country: "BR" },

  linkedin: "https://www.linkedin.com/in/gustavo-franchi-ruiz-20b3b31b9/",
  github: "https://github.com/gustavo-franchi-ruiz-git",

  // Dados estruturados (JSON-LD) que o Google lê sobre você.
  employer: "Siena Company",
  school: "FATEC Americana",
  knowsAbout: [
    "TOTVS Fluig",
    "TOTVS Protheus",
    "BPM",
    "C#",
    "ASP.NET Core",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "SQL Server",
    "Supabase",
  ],

  // Currículo em PDF: coloque em /public e informe o caminho de cada idioma.
  // Enquanto for null, o link de currículo não aparece.
  resume: {
    pt: null as string | null, // ex.: "/curriculo-gustavo-franchi-ruiz.pdf"
    en: null as string | null, // ex.: "/resume-gustavo-franchi-ruiz.pdf"
  },
};

// =====================================================================
// TIPOS
// =====================================================================

export type Locale = "pt" | "en";

export type Labeled = { label: string; text: string };

type WorkItem = {
  title: string;
  context: string;
  period: string | null;
  description: string;
  stack: string;
  url?: string;
};

export type Content = {
  htmlLang: string;
  path: string;
  meta: {
    title: string;
    description: string;
    jobTitle: string;
    ogLocale: string;
    ogTags: string[];
    ogAlt: string;
  };
  skip: string;
  navLabel: string;
  nav: { label: string; href: string }[];
  langSwitch: { label: string; short: string; href: string; hrefLang: string };

  hero: {
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    facts: Labeled[];
  };

  work: {
    title: string;
    lead: string;
    stackLabel: string;
    items: WorkItem[];
    feature: {
      title: string;
      intro: string;
      decisionsTitle: string;
      decisions: string[];
      stackTitle: string;
      stack: string;
      url: string;
      urlLabel: string;
      cta: string;
      image: string;
      imageAlt: string;
    };
  };

  fluig: {
    title: string;
    lead: string;
    capabilities: Labeled[];
    engagement: string;
    cta: string;
    emailSubject: string;
  };

  services: {
    title: string;
    lead: string;
    items: Labeled[];
  };

  about: {
    title: string;
    paragraphs: string[];
    careerTitle: string;
    career: { role: string; company: string; period: string }[];
    educationTitle: string;
    education: string;
    skillsTitle: string;
    skills: Labeled[];
    resumeCta: string;
  };

  contact: {
    title: string;
    text: string;
    emailSubject: string;
    whatsappMessage: string;
    location: string;
  };

  footer: { note: string };
};

// =====================================================================
// CONTEÚDO EM PORTUGUÊS
// =====================================================================

const pt: Content = {
  htmlLang: "pt-BR",
  path: "/",
  meta: {
    title: "Gustavo Franchi Ruiz | Desenvolvedor Full Stack e TOTVS Fluig",
    description:
      "Desenvolvedor full stack em Americana (SP). Sistemas corporativos de manufatura e logística, processos no TOTVS Fluig integrados ao Protheus e produtos web.",
    jobTitle: "Desenvolvedor Full Stack",
    ogLocale: "pt_BR",
    ogTags: ["Sistemas corporativos", "TOTVS Fluig", "Produtos web"],
    ogAlt: "Gustavo Franchi Ruiz, desenvolvedor full stack: sites, sistemas e automações",
  },
  skip: "Pular para o conteúdo",
  navLabel: "Navegação principal",
  nav: [
    { label: "Trabalho", href: "#work" },
    { label: "Fluig", href: "#fluig" },
    { label: "Serviços", href: "#services" },
    { label: "Sobre", href: "#about" },
    { label: "Contato", href: "#contact" },
  ],
  langSwitch: { label: "Read in English", short: "EN", href: "/en", hrefLang: "en" },

  hero: {
    title: "Desenvolvo sistemas que sustentam a operação de empresas.",
    lead:
      "Sou Gustavo Franchi Ruiz, desenvolvedor full stack. Há mais de 4 anos construo sistemas corporativos de manufatura e logística e processos no TOTVS Fluig integrados ao Protheus.",
    primary: "Ver trabalho",
    secondary: "Entrar em contato",
    facts: [
      { label: "Atualmente", text: "Desenvolvedor Full Stack na Siena Company" },
      { label: "Especialidade", text: "Sistemas corporativos e TOTVS Fluig" },
      { label: "Base", text: "Americana (SP), com atendimento remoto" },
      { label: "Agenda", text: "Poucos projetos independentes por vez" },
    ],
  },

  work: {
    title: "Trabalho selecionado",
    lead: "Uma amostra do que construo, da fábrica ao condomínio.",
    stackLabel: "Tecnologias",
    items: [
      {
        title: "Sistema de execução da manufatura (MES)",
        context: "Siena Company",
        period: "2024 – atual",
        description:
          "Reconstrução completa do sistema, com API em ASP.NET Core, interface em React e TypeScript, testes automatizados e entrega contínua com Docker.",
        stack: "C#, .NET 6, ASP.NET Core, React, TypeScript, Docker",
      },
      {
        title: "Gestão de armazém (WMS)",
        context: "Siena Company",
        period: "2024 – atual",
        description:
          "APIs REST modulares em NestJS e interfaces em React, com Kafka e Redis em containers e consultas otimizadas em SQL Server.",
        stack: "NestJS, Node.js, React, SQL Server, Kafka, Redis",
      },
      {
        title: "Processos corporativos no TOTVS Fluig",
        context: "Siena Company",
        period: "2022 – 2024",
        description:
          "Workflows, formulários customizados e datasets para processos das áreas de negócio, integrados ao TOTVS Protheus e a sistemas de terceiros por REST e SOAP.",
        stack: "TOTVS Fluig, JavaScript, jQuery, REST, SOAP",
      },
      {
        title: "Cond-Ops",
        context: "Produto próprio",
        period: null,
        description:
          "Gestão da manutenção de condomínios: ordens de serviço, cotações de fornecedores, fotos de antes e depois e relatórios.",
        stack: "React, TypeScript, Supabase, PostgreSQL",
        url: "https://www.cond-ops.com.br",
      },
    ],
    feature: {
      title: "Cond-Ops em detalhe",
      intro:
        "Começou para ajudar minha mãe, que é síndica, a tirar a manutenção do condomínio do WhatsApp e das planilhas. Virou um produto independente, pensado para síndicos, zeladores e administradoras.",
      decisionsTitle: "Decisões técnicas",
      decisions: [
        "Vários condomínios por conta, com os dados de cada um isolados por Row Level Security no PostgreSQL.",
        "Fotos comprimidas no próprio navegador, de 4–8 MB para 200–400 KB, guardadas em bucket privado e exibidas por URLs assinadas.",
        "Regras críticas validadas no banco, com funções que travam a linha durante uploads simultâneos.",
        "Histórico de auditoria em cada ordem de serviço e cotações por item com escolha do fornecedor vencedor.",
      ],
      stackTitle: "Stack",
      stack: "React 18, TypeScript, Vite, Supabase (PostgreSQL, Auth, Storage), Vercel",
      url: "https://www.cond-ops.com.br",
      urlLabel: "cond-ops.com.br",
      cta: "Visitar cond-ops.com.br",
      image: "/screenshotProjeto.png",
      imageAlt:
        "Página do Cond-Ops com o título “Pare de gerenciar a manutenção do condomínio pelo WhatsApp” e a tela do app com a lista de ordens de serviço",
    },
  },

  fluig: {
    title: "TOTVS Fluig",
    lead:
      "Foram dois anos e meio dedicados ao Fluig, automatizando processos corporativos e integrando a plataforma ao TOTVS Protheus. Hoje atendo empresas que precisam evoluir, integrar ou estabilizar seus processos na plataforma.",
    capabilities: [
      {
        label: "Workflows (BPM)",
        text: "Processos de aprovação e automação com eventos, regras de negócio e integrações em cada etapa.",
      },
      {
        label: "Formulários",
        text: "Formulários customizados em HTML, JavaScript e jQuery, com validações, campos dinâmicos e tabelas pai e filho.",
      },
      {
        label: "Datasets",
        text: "Datasets customizados que consultam e cruzam dados do Fluig, do Protheus e de outros bancos.",
      },
      {
        label: "Integrações",
        text: "Comunicação REST e SOAP entre o Fluig, o TOTVS Protheus e sistemas de terceiros.",
      },
    ],
    engagement:
      "O trabalho é remoto, feito no ambiente de homologação da empresa, e pode ser por projeto, banco de horas ou sustentação de processos existentes.",
    cta: "Conversar sobre um projeto Fluig",
    emailSubject: "Projeto TOTVS Fluig",
  },

  services: {
    title: "Projetos independentes",
    lead: "Além dos sistemas corporativos, aceito poucos projetos por vez, com o mesmo padrão de engenharia.",
    items: [
      {
        label: "Sistemas sob medida",
        text: "Aplicações web para processos que hoje vivem em planilhas e mensagens, como foi com o Cond-Ops.",
      },
      {
        label: "Integrações e automações",
        text: "APIs e rotinas que conectam ERPs, bancos de dados e serviços, para os dados circularem sem retrabalho.",
      },
      {
        label: "Sites e produtos web",
        text: "Sites institucionais e páginas de produto rápidos, acessíveis e preparados para o Google.",
      },
    ],
  },

  about: {
    title: "Sobre",
    paragraphs: [
      "Sou formado em Análise e Desenvolvimento de Sistemas pela FATEC Americana e trabalho com software corporativo desde 2021, quando comecei com PL/SQL e relatórios para ERP.",
      "Gosto de entender o processo antes de escrever código: conversar com quem usa, achar onde ele trava e só então decidir a solução. No dia a dia, uso IA (Claude) para revisar código, escrever testes e automatizar o que é repetitivo.",
    ],
    careerTitle: "Carreira",
    career: [
      { role: "Desenvolvedor Full Stack", company: "Siena Company", period: "set 2024 – atual" },
      { role: "Desenvolvedor Fluig (BPM)", company: "Siena Company", period: "abr 2022 – set 2024" },
      { role: "Estagiário de TI", company: "MKDATA Softwares", period: "mar 2021 – nov 2021" },
    ],
    educationTitle: "Formação",
    education: "Análise e Desenvolvimento de Sistemas, FATEC Americana, 2018 – 2021",
    skillsTitle: "Tecnologias",
    skills: [
      { label: "Back-end", text: "C#, .NET 6, ASP.NET Core, Node.js, NestJS, REST, SOAP" },
      { label: "Front-end", text: "React, Next.js, TypeScript, JavaScript, HTML, CSS" },
      { label: "Dados", text: "SQL Server, Oracle (PL/SQL), PostgreSQL, Firebird, SQLite" },
      { label: "Plataformas", text: "TOTVS Fluig, TOTVS Protheus, Supabase, Docker" },
      { label: "Práticas", text: "CI/CD, testes automatizados, Clean Code, métodos ágeis" },
      { label: "Idiomas", text: "Português nativo, inglês B2" },
    ],
    resumeCta: "Baixar currículo (PDF)",
  },

  contact: {
    title: "Contato",
    text: "Para projetos, consultoria em TOTVS Fluig ou uma conversa sobre software, escreva para mim.",
    emailSubject: "Contato pelo site",
    whatsappMessage: "Olá, Gustavo. Vim pelo seu site e gostaria de conversar sobre um projeto.",
    location: "Americana (SP), Brasil",
  },

  footer: { note: "Projetado e desenvolvido por mim, com Next.js." },
};

// =====================================================================
// CONTENT IN ENGLISH
// =====================================================================

const en: Content = {
  htmlLang: "en",
  path: "/en",
  meta: {
    title: "Gustavo Franchi Ruiz | Full-Stack and TOTVS Fluig Developer",
    description:
      "Full-stack developer based in Brazil. Enterprise manufacturing and logistics systems, TOTVS Fluig processes integrated with Protheus, and web products.",
    jobTitle: "Full-Stack Developer",
    ogLocale: "en_US",
    ogTags: ["Enterprise systems", "TOTVS Fluig", "Web products"],
    ogAlt: "Gustavo Franchi Ruiz, full-stack developer: websites, web apps and integrations",
  },
  skip: "Skip to content",
  navLabel: "Main navigation",
  nav: [
    { label: "Work", href: "#work" },
    { label: "Fluig", href: "#fluig" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  langSwitch: { label: "Ler em português", short: "PT", href: "/", hrefLang: "pt-BR" },

  hero: {
    title: "I build the systems companies run their operations on.",
    lead:
      "I'm Gustavo Franchi Ruiz, a full-stack developer. For 4+ years I've built enterprise manufacturing and logistics systems and TOTVS Fluig processes integrated with Protheus.",
    primary: "See the work",
    secondary: "Get in touch",
    facts: [
      { label: "Currently", text: "Full-Stack Developer at Siena Company" },
      { label: "Focus", text: "Enterprise systems and TOTVS Fluig" },
      { label: "Based in", text: "Americana, Brazil, working remotely" },
      { label: "Availability", text: "A few independent projects at a time" },
    ],
  },

  work: {
    title: "Selected work",
    lead: "A sample of what I build, from the factory floor to residential buildings.",
    stackLabel: "Stack",
    items: [
      {
        title: "Manufacturing execution system (MES)",
        context: "Siena Company",
        period: "2024 – present",
        description:
          "A complete rebuild, with an ASP.NET Core API, a React and TypeScript interface, automated tests and continuous delivery with Docker.",
        stack: "C#, .NET 6, ASP.NET Core, React, TypeScript, Docker",
      },
      {
        title: "Warehouse management (WMS)",
        context: "Siena Company",
        period: "2024 – present",
        description:
          "Modular NestJS REST APIs and React interfaces, with Kafka and Redis in containers and tuned SQL Server queries.",
        stack: "NestJS, Node.js, React, SQL Server, Kafka, Redis",
      },
      {
        title: "Corporate processes on TOTVS Fluig",
        context: "Siena Company",
        period: "2022 – 2024",
        description:
          "Workflows, custom forms and datasets for business teams' processes, integrated with TOTVS Protheus and third-party systems over REST and SOAP.",
        stack: "TOTVS Fluig, JavaScript, jQuery, REST, SOAP",
      },
      {
        title: "Cond-Ops",
        context: "My own product",
        period: null,
        description:
          "Maintenance management for residential buildings: work orders, supplier quotes, before and after photos, and reports.",
        stack: "React, TypeScript, Supabase, PostgreSQL",
        url: "https://www.cond-ops.com.br",
      },
    ],
    feature: {
      title: "Cond-Ops in detail",
      intro:
        "It started as a way to help my mother, who manages a residential building, move maintenance out of WhatsApp and spreadsheets. It became a standalone product for building managers, caretakers and property managers.",
      decisionsTitle: "Technical decisions",
      decisions: [
        "Multiple buildings per account, with each building's data isolated by Row Level Security in PostgreSQL.",
        "Photos compressed in the browser, from 4–8 MB to 200–400 KB, stored in a private bucket and served through signed URLs.",
        "Critical rules enforced in the database, with functions that lock the row during concurrent uploads.",
        "An audit trail on every work order, and per-item quotes with a winning supplier.",
      ],
      stackTitle: "Stack",
      stack: "React 18, TypeScript, Vite, Supabase (PostgreSQL, Auth, Storage), Vercel",
      url: "https://www.cond-ops.com.br",
      urlLabel: "cond-ops.com.br",
      cta: "Visit cond-ops.com.br",
      image: "/screenshotProjeto.png",
      imageAlt:
        "Cond-Ops landing page with its headline in Portuguese and the app screen listing building maintenance work orders",
    },
  },

  fluig: {
    title: "TOTVS Fluig",
    lead:
      "I spent two and a half years dedicated to Fluig, automating corporate processes and integrating the platform with TOTVS Protheus. Today I work with companies that need to extend, integrate or stabilize their processes on the platform.",
    capabilities: [
      {
        label: "Workflows (BPM)",
        text: "Approval and automation processes with events, business rules and integrations at every step.",
      },
      {
        label: "Forms",
        text: "Custom forms in HTML, JavaScript and jQuery, with validation, dynamic fields and parent-child tables.",
      },
      {
        label: "Datasets",
        text: "Custom datasets that query and combine data from Fluig, Protheus and other databases.",
      },
      {
        label: "Integrations",
        text: "REST and SOAP communication between Fluig, TOTVS Protheus and third-party systems.",
      },
    ],
    engagement:
      "Work is remote, done in the company's staging environment, and can be a fixed-scope project, a monthly hours bank or ongoing support for existing processes.",
    cta: "Discuss a Fluig project",
    emailSubject: "TOTVS Fluig project",
  },

  services: {
    title: "Independent projects",
    lead: "Alongside enterprise systems, I take on a few projects at a time, built to the same engineering standard.",
    items: [
      {
        label: "Custom web apps",
        text: "Web applications for processes that live in spreadsheets and chat threads today, as Cond-Ops did.",
      },
      {
        label: "Integrations and automation",
        text: "APIs and routines that connect ERPs, databases and services, so data moves without rework.",
      },
      {
        label: "Websites and web products",
        text: "Company websites and product pages that are fast, accessible and ready for search.",
      },
    ],
  },

  about: {
    title: "About",
    paragraphs: [
      "I hold a degree in Systems Analysis and Development from FATEC Americana and have worked on enterprise software since 2021, starting with PL/SQL and ERP reports.",
      "I like to understand the process before writing code: talk to the people who use it, find where it gets stuck, and only then decide on the solution. Day to day, I use AI (Claude) to review code, write tests and automate repetitive work.",
    ],
    careerTitle: "Career",
    career: [
      { role: "Full-Stack Developer", company: "Siena Company", period: "Sep 2024 – present" },
      { role: "Fluig (BPM) Developer", company: "Siena Company", period: "Apr 2022 – Sep 2024" },
      { role: "IT Intern", company: "MKDATA Softwares", period: "Mar 2021 – Nov 2021" },
    ],
    educationTitle: "Education",
    education: "Systems Analysis and Development, FATEC Americana, 2018 – 2021",
    skillsTitle: "Stack",
    skills: [
      { label: "Back end", text: "C#, .NET 6, ASP.NET Core, Node.js, NestJS, REST, SOAP" },
      { label: "Front end", text: "React, Next.js, TypeScript, JavaScript, HTML, CSS" },
      { label: "Data", text: "SQL Server, Oracle (PL/SQL), PostgreSQL, Firebird, SQLite" },
      { label: "Platforms", text: "TOTVS Fluig, TOTVS Protheus, Supabase, Docker" },
      { label: "Practices", text: "CI/CD, automated testing, Clean Code, Agile" },
      { label: "Languages", text: "Portuguese (native), English (B2, studied in Malta)" },
    ],
    resumeCta: "Download résumé (PDF)",
  },

  contact: {
    title: "Contact",
    text: "For projects, TOTVS Fluig consulting or a conversation about software, write to me.",
    emailSubject: "Contact from your website",
    whatsappMessage: "Hi Gustavo, I found your website and would like to talk about a project.",
    location: "Americana, São Paulo, Brazil",
  },

  footer: { note: "Designed and built by me with Next.js." },
};

export const content: Record<Locale, Content> = { pt, en };

// =====================================================================
// LINKS
// =====================================================================

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mailLink(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
