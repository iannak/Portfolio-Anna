import type { IconName } from "./components/Icon";

export type Lang = "pt" | "en";
export type Text = Record<Lang, string>;
type YearMonth = `${number}-${number}`;

export const SITE_URL = "https://portfolio-anna-olive.vercel.app";

export const contact = {
  email: "franz.karols@gmail.com",
  phone: "+55 (41) 99241-0704",
  whatsapp: "https://wa.me/5541992410704",
  linkedin: "https://www.linkedin.com/in/annakarolinafranz",
  github: "https://github.com/iannak",
  youtube: "https://www.youtube.com/@annagirltech",
  x: "https://x.com/FranzKarols",
  resume: "/Anna_Karolina_Franz_Software_Engineer.pdf",
};

export const ui = {
  hello: { pt: "Olá, sou", en: "Hello, I’m" },
  badge: { pt: "Tech Lead na BGTR", en: "Tech Lead at BGTR" },
  theme: { pt: "Alternar tema claro e escuro", en: "Switch between light and dark theme" },
  resume: { pt: "Baixar currículo", en: "Download résumé (Portuguese)" },
  switchLang: { pt: "View this site in English", en: "Ver este site em português" },
  seeProjects: { pt: "Ver projetos", en: "View projects" },
  experienceText: { pt: "Mais de 6 anos entre backend, full stack e liderança técnica.", en: "Over 6 years across backend, full stack and technical leadership." },
  skillsText: { pt: "Tecnologias e práticas que uso do planejamento à publicação.", en: "Technologies and practices I use from planning to release." },
  projectsText: { pt: "Projetos pessoais e de estudo, com código aberto no GitHub.", en: "Personal and study projects, with source code on GitHub." },
  formTitle: { pt: "Envie uma mensagem", en: "Send a message" },
  role: { pt: "Tech Lead e engenheira de software", en: "Tech Lead and software engineer" },
  intro: {
    pt: "Há mais de 6 anos desenvolvo software, com foco em backend. Hoje lidero um time de 6 pessoas em projetos de mobilidade elétrica, saúde e mídia, e continuo programando em Python, Vue 3, Flutter, Swift e Kotlin.",
    en: "I have been building software for over 6 years, with a focus on backend. Today I lead a team of 6 on electric mobility, healthcare and media projects, and I still write code in Python, Vue 3, Flutter, Swift and Kotlin.",
  },
  description: {
    pt: "Tech Lead com mais de 6 anos em desenvolvimento de software: Node.js, TypeScript, Python, Vue.js, Flutter e AWS.",
    en: "Tech Lead with over 6 years in software development: Node.js, TypeScript, Python, Vue.js, Flutter and AWS.",
  },
  location: { pt: "São José dos Pinhais, PR, Brasil", en: "São José dos Pinhais, Paraná, Brazil" },
  skip: { pt: "Pular para o conteúdo", en: "Skip to content" },
  navLabel: { pt: "Seções", en: "Sections" },
  work: { pt: "Atuação", en: "What I do" },
  experience: { pt: "Experiência", en: "Experience" },
  skills: { pt: "Competências", en: "Skills" },
  projects: { pt: "Projetos", en: "Projects" },
  recommendations: { pt: "Recomendações", en: "Recommendations" },
  recommendationsText: { pt: "Resumo do que colegas e lideranças escreveram sobre mim no LinkedIn.", en: "A summary of what colleagues and managers wrote about me on LinkedIn." },
  recommendationsMixed: { pt: "Resumos do que escreveram sobre mim no LinkedIn e, entre aspas, textos enviados por aqui.", en: "Summaries of what people wrote about me on LinkedIn and, in quotes, texts sent through this page." },
  readOnLinkedin: { pt: "Ler os textos completos no LinkedIn", en: "Read the full texts on LinkedIn" },
  writeTitle: { pt: "Já trabalhou comigo? Deixe sua recomendação", en: "Have we worked together? Leave a recommendation" },
  writeText: { pt: "Eu leio cada texto antes de publicar aqui.", en: "I read every text before publishing it here." },
  contact: { pt: "Contato", en: "Contact" },
  talk: { pt: "Fale comigo", en: "Get in touch" },
  current: { pt: "atual", en: "present" },
  client: { pt: "Cliente", en: "Client" },
  otherContracts: { pt: "Contratos paralelos, 2022 a 2026", en: "Parallel contracts, 2022 to 2026" },
  earlyCareer: { pt: "Início de carreira, 2020 a 2022", en: "Early career, 2020 to 2022" },
  education: { pt: "Formação e cursos", en: "Education and courses" },
  code: { pt: "Código", en: "Code" },
  demo: { pt: "Abrir demo", en: "Open demo" },
  moreCode: { pt: "Mais projetos no GitHub", en: "More projects on GitHub" },
  contactTitle: { pt: "Vamos conversar", en: "Let’s talk" },
  contactText: {
    pt: "Escreva pelo formulário ou, se preferir, direto por um destes canais.",
    en: "Use the form or, if you prefer, reach me directly here.",
  },
  phone: { pt: "Telefone e WhatsApp", en: "Phone and WhatsApp" },
  email: { pt: "E-mail", en: "Email" },
  place: { pt: "Localização", en: "Location" },
} satisfies Record<string, Text>;

export const stats: { value: string; label: Text }[] = [
  { value: "6+", label: { pt: "anos de experiência", en: "years of experience" } },
  { value: "6", label: { pt: "pessoas no time que lidero", en: "people on the team I lead" } },
  { value: "3", label: { pt: "segmentos: mobilidade, saúde e mídia", en: "segments: mobility, healthcare, media" } },
];

export const strengths: { icon: IconName; title: Text; text: Text }[] = [
  {
    icon: "users",
    title: { pt: "Liderança técnica", en: "Technical leadership" },
    text: {
      pt: "Defino arquitetura e padrões, conduzo o code review e faço a gestão das pessoas e do board de um time de backend, frontend, mobile, QA e DevOps.",
      en: "I define architecture and standards, run code review, and manage the people and the board of a team spanning backend, frontend, mobile, QA and DevOps.",
    },
  },
  {
    icon: "server",
    title: { pt: "Backend de alto volume", en: "High-volume backend" },
    text: {
      pt: "Construí microsserviços, processamento em lote e integrações com Kafka e RabbitMQ em ambiente de dados de crédito na Serasa.",
      en: "I built microservices, batch processing and Kafka and RabbitMQ integrations in a credit data environment at Serasa.",
    },
  },
  {
    icon: "check",
    title: { pt: "Qualidade e entrega", en: "Quality and delivery" },
    text: {
      pt: "Criei a estrutura de CI/CD no GitLab, estruturei a automação de QA com Playwright e uso agentes de IA de planejamento a releases.",
      en: "I set up the GitLab CI/CD structure, established QA automation with Playwright, and use AI agents from planning through releases.",
    },
  },
];

type Job = {
  role: Text;
  company: string;
  client?: string;
  place?: Text;
  start: YearMonth;
  end?: YearMonth;
  highlights: Text[];
  stack: string[];
};

const remote: Text = { pt: "Remoto", en: "Remote" };

export const jobs: Job[] = [
  {
    role: { pt: "Tech Lead", en: "Tech Lead" },
    company: "Be Greater Company (BGTR)",
    place: remote,
    start: "2025-11",
    highlights: [
      {
        pt: "Lidero tecnicamente 6 pessoas em três segmentos: aluguel de motocicletas elétricas, solução digital para o segmento médico e plataforma de notícias e conteúdo.",
        en: "Technical lead for 6 people across three segments: electric motorcycle rental, a digital solution for the medical sector, and a news and content platform.",
      },
      {
        pt: "Defino arquitetura, decisões técnicas e padrões de engenharia, e conduzo o code review.",
        en: "I define architecture, technical decisions and engineering standards, and run code review.",
      },
      {
        pt: "Desenvolvo no backend com FastAPI, no frontend com Vue 3 e no mobile com Flutter, Swift e Kotlin.",
        en: "I build backend with FastAPI, frontend with Vue 3, and mobile with Flutter, Swift and Kotlin.",
      },
      {
        pt: "Criei a estrutura de pipelines de CI/CD no GitLab e cuido do versionamento e da publicação na AWS.",
        en: "I created the GitLab CI/CD pipeline structure and take care of versioning and releases on AWS.",
      },
      {
        pt: "Estruturei os processos de qualidade e a automação de QA com Playwright.",
        en: "I established the quality processes and QA automation with Playwright.",
      },
      {
        pt: "Faço a gestão do time e do board: objetivos individuais, sprints, daily, backlog e prioridades.",
        en: "I manage the team and the board: individual goals, sprints, dailies, backlog and priorities.",
      },
    ],
    stack: ["Python", "FastAPI", "Vue 3", "TypeScript", "Flutter", "Swift", "Kotlin", "PostgreSQL", "AWS", "Terraform", "Docker", "GitLab CI/CD", "Playwright"],
  },
  {
    role: { pt: "Analista Backend Sênior", en: "Senior Backend Analyst" },
    company: "act digital",
    client: "Serasa",
    place: { pt: "São Paulo, SP", en: "São Paulo, Brazil" },
    start: "2026-03",
    end: "2026-10",
    highlights: [
      {
        pt: "Desenvolvi um microsserviço que substituiu um fluxo de monitoramento por e-mail: os relatórios passaram a uma interface web, com consulta sob demanda.",
        en: "Built a microservice that replaced an email-based monitoring flow: reports moved to a web interface, available on demand.",
      },
      {
        pt: "Implementei disparo de contatos em massa com processamento em lote e relatórios exportáveis em Excel.",
        en: "Implemented bulk contact dispatch with batch processing and reports exportable to Excel.",
      },
      {
        pt: "Trabalhei com mensageria em Kafka e RabbitMQ e com otimização de queries em PostgreSQL e MongoDB.",
        en: "Worked with Kafka and RabbitMQ messaging and with query optimization in PostgreSQL and MongoDB.",
      },
      {
        pt: "Ampliei a cobertura de testes e corrigi vulnerabilidades apontadas pelo SonarQube e pelo Veracode.",
        en: "Expanded test coverage and fixed vulnerabilities flagged by SonarQube and Veracode.",
      },
    ],
    stack: ["Node.js", "NestJS", "TypeScript", "Python", "Angular", "React", "Kafka", "RabbitMQ", "PostgreSQL", "MongoDB", "AWS", "Kubernetes", "Terraform"],
  },
  {
    role: { pt: "Analista Backend Pleno", en: "Mid-level Backend Analyst" },
    company: "act digital",
    client: "Serasa",
    place: { pt: "São Paulo, SP", en: "São Paulo, Brazil" },
    start: "2025-07",
    end: "2026-02",
    highlights: [
      {
        pt: "Desenvolvi novas funcionalidades, fiz manutenção em sistemas backend e escrevi testes unitários para as entregas.",
        en: "Developed new features, maintained backend systems and wrote unit tests for what I delivered.",
      },
      {
        pt: "Atuei na infraestrutura em AWS com Terraform e Kubernetes e em pipelines de CI/CD no Jenkins.",
        en: "Worked on AWS infrastructure with Terraform and Kubernetes, and on Jenkins CI/CD pipelines.",
      },
    ],
    stack: ["Python", "Node.js", "TypeScript", "AWS", "Terraform", "Kubernetes", "Jenkins"],
  },
  {
    role: { pt: "Analista Python", en: "Python Analyst" },
    company: "E-Deploy",
    client: "Zamp (Burger King, Popeyes)",
    start: "2025-04",
    end: "2026-02",
    highlights: [
      {
        pt: "Desenvolvi funcionalidades no MWPOS, sistema de PDV, com refatoração e manutenção do legado em Python 2.7.",
        en: "Developed features for MWPOS, a point-of-sale system, and refactored and maintained its Python 2.7 legacy code.",
      },
      {
        pt: "Identifiquei débitos técnicos e apoiei o time nas fases de melhoria.",
        en: "Identified technical debt and supported the team through the improvement phases.",
      },
    ],
    stack: ["Python"],
  },
  {
    role: { pt: "Engenheira de Software", en: "Software Engineer" },
    company: "Lighthouse",
    client: "Mills",
    start: "2024-01",
    end: "2025-02",
    highlights: [
      {
        pt: "Atuei como full stack, entregando novas funcionalidades e suporte, e participei de implantações em produção.",
        en: "Worked full stack, delivering new features and support, and took part in production deployments.",
      },
      {
        pt: "Interagi diretamente com o cliente em dailies e na rotina do projeto.",
        en: "Worked directly with the client in dailies and day-to-day project work.",
      },
    ],
    stack: ["Node.js", "Next.js"],
  },
  {
    role: { pt: "Desenvolvedora Full Stack", en: "Full Stack Developer" },
    company: "C&R Inovação",
    place: remote,
    start: "2022-10",
    end: "2024-02",
    highlights: [
      {
        pt: "Integrei novas funcionalidades, participei de code review e prestei suporte ao cliente.",
        en: "Integrated new features, took part in code review and provided customer support.",
      },
    ],
    stack: ["React", "Node.js", "Next.js"],
  },
];

type ShortJob = { role: Text; company: string; start: YearMonth; end: YearMonth; note?: Text };

const frontend: Text = { pt: "Desenvolvedora Frontend", en: "Frontend Developer" };
const python: Text = { pt: "Desenvolvedora Python", en: "Python Developer" };

export const otherContracts: ShortJob[] = [
  { role: frontend, company: "Squadra Digital", start: "2026-02", end: "2026-05", note: { pt: "Frontend a partir de layout no Figma, com testes unitários e end-to-end", en: "Frontend from Figma designs, with unit and end-to-end tests" } },
  { role: { pt: "Desenvolvedora Frontend Pleno", en: "Mid-level Frontend Developer" }, company: "PSafe Brasil", start: "2024-04", end: "2024-10" },
  { role: frontend, company: "eHive", start: "2024-02", end: "2024-06" },
  { role: { pt: "Engenheira de Software", en: "Software Engineer" }, company: "Lance Consórcio", start: "2023-02", end: "2023-12", note: { pt: "Projeto Queroluz: PHP/Laravel, React, TypeScript e Chakra UI", en: "Queroluz project: PHP/Laravel, React, TypeScript and Chakra UI" } },
  { role: frontend, company: "CloudValid.com", start: "2023-07", end: "2023-10" },
  { role: { pt: "Analista de Sistemas", en: "Systems Analyst" }, company: "INFOX Tecnologia", start: "2022-10", end: "2023-05", note: { pt: "Desenvolvimento de plataforma", en: "Platform development" } },
  { role: frontend, company: "Hero99", start: "2022-10", end: "2023-02", note: { pt: "Telas desktop e mobile com integração ao backend", en: "Desktop and mobile screens with backend integration" } },
];

export const earlyCareer: ShortJob[] = [
  { role: python, company: "MaisTODOS", start: "2022-03", end: "2022-09" },
  { role: frontend, company: "Tauffer Consulting", start: "2022-08", end: "2022-08", note: { pt: "Landing page de workspace e repositórios", en: "Landing page for workspaces and repositories" } },
  { role: { pt: "Desenvolvedora React", en: "React Developer" }, company: "PSafe Brasil", start: "2022-03", end: "2022-06", note: { pt: "ReactJS e Open Science Framework", en: "ReactJS and Open Science Framework" } },
  { role: python, company: "Escodoo", start: "2022-01", end: "2022-04", note: { pt: "Open source na OCA para transporte de cargas e gestão de frotas", en: "Open source at OCA for freight transport and fleet management" } },
  { role: python, company: "Panteu Tecnologia em Seguros", start: "2021-04", end: "2022-03", note: { pt: "Sistema de seguros", en: "Insurance system" } },
  { role: frontend, company: "WeDev Software", start: "2020-11", end: "2021-11", note: { pt: "Crypto Digital Bank, RunnerShot e CryptoSports", en: "Crypto Digital Bank, RunnerShot and CryptoSports" } },
  { role: frontend, company: "Nucleo", start: "2021-05", end: "2021-09" },
  { role: frontend, company: "Social Comics Entretenimento", start: "2021-02", end: "2021-04", note: { pt: "Backoffice web", en: "Web back office" } },
  { role: frontend, company: "WanSoft Brazil", start: "2020-11", end: "2021-01", note: { pt: "Software de delivery", en: "Delivery software" } },
  { role: frontend, company: "Triangulos Tecnologia", start: "2020-09", end: "2020-12", note: { pt: "Landing pages e sites institucionais", en: "Landing pages and company websites" } },
  { role: { pt: "Estágio em Frontend", en: "Frontend Intern" }, company: "Agência Ohami", start: "2020-07", end: "2020-09", note: { pt: "E-commerce em VTEX", en: "E-commerce on VTEX" } },
  { role: { pt: "Desenvolvedora Web", en: "Web Developer" }, company: "Freelance", start: "2020-06", end: "2020-07" },
];

const same = (s: string): Text => ({ pt: s, en: s });

export const skills: { icon: IconName; title: Text; items: Text }[] = [
  { icon: "code", title: { pt: "Linguagens", en: "Languages" }, items: { pt: "JavaScript, TypeScript, Python, Swift, Kotlin, PHP, SQL, Java (noções)", en: "JavaScript, TypeScript, Python, Swift, Kotlin, PHP, SQL, Java (basics)" } },
  { icon: "server", title: same("Backend"), items: { pt: "Node.js, NestJS, FastAPI, Laravel, APIs REST, microsserviços, processamento em lote", en: "Node.js, NestJS, FastAPI, Laravel, REST APIs, microservices, batch processing" } },
  { icon: "layout", title: same("Frontend"), items: same("Vue.js, React, Next.js, Angular, Chakra UI") },
  { icon: "mobile", title: same("Mobile"), items: same("Flutter, Swift, Kotlin") },
  { icon: "database", title: { pt: "Dados e mensageria", en: "Data and messaging" }, items: { pt: "PostgreSQL, MongoDB, modelagem e otimização de queries, Apache Kafka, RabbitMQ", en: "PostgreSQL, MongoDB, data modeling and query optimization, Apache Kafka, RabbitMQ" } },
  { icon: "cloud", title: { pt: "Cloud e CI/CD", en: "Cloud and CI/CD" }, items: same("AWS, Lambda, Docker, Kubernetes, Terraform, GitLab CI/CD, Jenkins") },
  { icon: "check", title: { pt: "Qualidade", en: "Quality" }, items: { pt: "Playwright, testes unitários, testes end-to-end, SonarQube, Veracode, Husky, Conventional Commits", en: "Playwright, unit tests, end-to-end tests, SonarQube, Veracode, Husky, Conventional Commits" } },
  { icon: "spark", title: { pt: "IA no desenvolvimento", en: "AI in development" }, items: { pt: "Agentes de IA, planejamento, code review, QA, documentação, releases", en: "AI agents, planning, code review, QA, documentation, releases" } },
];

export const education: { title: Text; detail: Text }[] = [
  { title: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development (undergraduate degree)" }, detail: { pt: "Estácio, 2026 a 2029, em andamento", en: "Estácio, 2026 to 2029, in progress" } },
  { title: { pt: "Formação Python e Orientação a Objetos", en: "Python and Object-Oriented Programming" }, detail: { pt: "Certificação", en: "Certification" } },
  { title: { pt: "Cursos de desenvolvimento", en: "Software development courses" }, detail: { pt: "Alura, 2024 a 2025", en: "Alura, 2024 to 2025" } },
  { title: { pt: "Next.js e React.js", en: "Next.js and React.js" }, detail: same("Udemy, 2022") },
  { title: same("Django REST Framework"), detail: same("Udemy (Geek), 2021") },
];

export const projects: { title: Text; text: Text; stack: string; repo: string; demo?: string; image?: string; icon?: IconName }[] = [
  {
    title: { pt: "Carrinho de compras", en: "Shopping cart" },
    text: { pt: "Vitrine de produtos com busca e carrinho, em React.", en: "Product storefront with search and a cart, built in React." },
    stack: "React, JavaScript, CSS",
    repo: "shopping-cart",
    demo: "https://shopping-cart-mu-amber.vercel.app",
    image: "/shopping-card.png",
  },
  {
    title: { pt: "Chatbot interativo", en: "Interactive chatbot" },
    text: { pt: "Chatbot de perguntas e respostas com modelos servidos pela GroqCloud.", en: "Question-and-answer chatbot using models served by GroqCloud." },
    stack: "Python, Docker, GroqCloud",
    repo: "chatbot_interativo",
    image: "/chatbot.png",
  },
  {
    title: { pt: "E-commerce serverless", en: "Serverless e-commerce" },
    text: { pt: "Aplicações serverless na AWS com CDK, orientadas a eventos.", en: "Event-driven serverless applications on AWS, built with CDK." },
    stack: "TypeScript, Lambda, DynamoDB, SNS, SQS, EventBridge",
    repo: "ECommerceAWS",
    icon: "cloud",
  },
  {
    title: { pt: "Lista de tarefas", en: "Task list" },
    text: { pt: "Gestão de tarefas com login e dados no Firestore.", en: "Task management with login and data stored in Firestore." },
    stack: "React, TypeScript, Material UI, Firebase",
    repo: "lista_tarefas",
    demo: "https://lista-tarefas-five-rho.vercel.app",
    image: "/list-tasks.png",
  },
  {
    title: { pt: "Exportação de CSV", en: "CSV export" },
    text: { pt: "Geração e exportação de dados em CSV a partir do PostgreSQL.", en: "Generates data and exports it to CSV from PostgreSQL." },
    stack: "Node.js, PostgreSQL, Faker.js",
    repo: "export-csv-node",
    icon: "database",
  },
  {
    title: { pt: "Gestão de produtos", en: "Product manager" },
    text: { pt: "Monorepo com frontend em Next.js e backend em NestJS.", en: "Monorepo with a Next.js frontend and a NestJS backend." },
    stack: "TypeScript, Next.js, NestJS, Tailwind CSS",
    repo: "product-manager",
    icon: "layout",
  },
];

/** Resumos das recomendações recebidas no LinkedIn, não são citações literais. */
export const recommendations: { name: string; linkedin: string; relation: Text; year: number; summary: Text }[] = [
  {
    name: "Marcelo Bortolini",
    linkedin: "https://www.linkedin.com/in/marcelo-bortolini/",
    relation: { pt: "Liderou meu trabalho na Lighthouse", en: "Managed me at Lighthouse" },
    year: 2024,
    summary: {
      pt: "Destaca a adaptação rápida a um cliente complexo, com várias tecnologias ao mesmo tempo, e gostaria de trabalhar comigo de novo.",
      en: "Highlights how quickly I adapted to a complex client with several technologies at once, and would like to work with me again.",
    },
  },
  {
    name: "Eduardo Erlo",
    linkedin: "https://www.linkedin.com/in/eduardoerlo/",
    relation: { pt: "Tech lead do meu time na CloudValid.com", en: "My tech lead at CloudValid.com" },
    year: 2024,
    summary: {
      pt: "Cita a facilidade para resolver problemas, a atualização técnica constante, o trabalho em equipe e a boa comunicação.",
      en: "Mentions problem solving, keeping up with new technology, teamwork and clear communication.",
    },
  },
  {
    name: "Eduardo Maurício Dias",
    linkedin: "https://www.linkedin.com/in/eduardo-mauricio-dias/",
    relation: { pt: "Estudou comigo", en: "Studied with me" },
    year: 2023,
    summary: {
      pt: "Recomenda meu trabalho em frontend, com ênfase em interfaces responsivas e no domínio do ecossistema JavaScript.",
      en: "Recommends my frontend work, with emphasis on responsive interfaces and command of the JavaScript ecosystem.",
    },
  },
  {
    name: "Tiago Arruda",
    linkedin: "https://www.linkedin.com/in/tiago-arruda-26a18321/",
    relation: { pt: "Liderou meu trabalho na Infox", en: "Managed me at Infox" },
    year: 2023,
    summary: {
      pt: "Elogia o equilíbrio entre habilidades técnicas e interpessoais, a abertura a feedback e a maturidade profissional.",
      en: "Praises the balance of technical and people skills, openness to feedback and professional maturity.",
    },
  },
  {
    name: "Gustavo Antunes",
    linkedin: "https://www.linkedin.com/in/gustavo-antunes-347853163/",
    relation: { pt: "Trabalhou no mesmo time que eu", en: "Worked on the same team as me" },
    year: 2023,
    summary: {
      pt: "Ressalta o cuidado com planejamento e qualidade de código, a proatividade e a contribuição para o bom clima do time.",
      en: "Points to my care for planning and code quality, my initiative and my part in keeping the team atmosphere positive.",
    },
  },
  {
    name: "Emilio Simoni",
    linkedin: "https://www.linkedin.com/in/emiliosimoni/",
    relation: { pt: "Liderou meu trabalho na PSafe", en: "Managed me at PSafe" },
    year: 2023,
    summary: {
      pt: "Conta que fui a principal responsável pelo frontend do sistema de gestão de ameaças, em React e Python, e valoriza a iniciativa e o compartilhamento de conhecimento.",
      en: "Notes that I was the main person responsible for the frontend of the threat management system, in React and Python, and values my initiative and knowledge sharing.",
    },
  },
];

const months: Record<Lang, string[]> = {
  pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

export function period(lang: Lang, start: YearMonth, end?: YearMonth) {
  const format = (ym: YearMonth) => {
    const [year, month] = ym.split("-");
    return `${months[lang][Number(month) - 1]} ${year}`;
  };
  if (start === end) return format(start);
  return `${format(start)} – ${end ? format(end) : ui.current[lang]}`;
}
