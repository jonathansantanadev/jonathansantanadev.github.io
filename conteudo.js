// Todo o texto do site fica aqui. Edite, salve e recarregue a página.
// Texto que muda com o idioma: { en: "...", pt: "..." }. Texto igual nos dois: "..." direto.
// O index.html repete os textos em inglês para buscadores e prévias de link: ao mudar um "en" daqui, mude lá também.
// cor: "violeta" | "azul" | "rosa" | "ardosia"    arte: "painel" | "fluxo"
// imagem: foto do projeto, no lugar da arte    nota: observação curta no cartão (opcional)
const CONTEUDO = {
  nome: "Jonathan Santana",
  email: "professor.jfsantana@gmail.com",
  // Só números, com 55 e DDD.
  whatsapp: "5519996055767",
  linkedin: "https://www.linkedin.com/in/jonathan-santtana/",
  github: "https://github.com/jonathanFesan",

  // Usados no index.html pelos atributos data-t (texto) e data-rotulo (aria-label).
  textos: {
    tituloPagina: { en: "Jonathan Felipe Santana | Python automations, AI agents and web apps", pt: "Jonathan Felipe Santana | Automações em Python, agentes de IA e aplicações web" },
    descricaoPagina: { en: "Portfolio of Jonathan Felipe Santana: Python automations, AI agent workflows, and web apps.", pt: "Portfólio de Jonathan Felipe Santana: automações em Python, fluxos com agentes de IA e aplicações web." },
    pular: { en: "Skip to projects", pt: "Ir para os projetos" },
    abrirMenu: { en: "Open menu", pt: "Abrir menu" },
    fecharMenu: { en: "Close menu", pt: "Fechar menu" },
    secoes: { en: "Sections", pt: "Seções" },
    menu: { en: "Main menu", pt: "Menu principal" },
    idioma: { en: "Language", pt: "Idioma" },
    inicio: { en: "Home", pt: "Início" },
    projetos: { en: "Projects", pt: "Projetos" },
    trajetoria: { en: "Background", pt: "Trajetória" },
    sobre: { en: "About", pt: "Sobre" },
    contato: { en: "Contact", pt: "Contato" },
    apresentacao: { en: "Building Python automations, AI agent workflows, and web apps.", pt: "Crio automações em Python, fluxos com agentes de IA e aplicações web." },
    verProjetos: { en: "View Projects", pt: "Ver projetos" },
    contatoLinkedin: { en: "Contact / LinkedIn", pt: "Contato / LinkedIn" },
    projetosTitulo: { en: "Featured projects", pt: "Projetos em destaque" },
    escolhaAno: { en: "Choose a year", pt: "Escolha um ano" },
    sobreTitulo: { en: "About me", pt: "Sobre mim" },
    sobreTexto: {
      en: "I started in IT, earned a degree in Physics, and worked as a teacher before moving into automation. Physics taught me to understand a problem before proposing a solution. The classroom taught me to explain things without overcomplicating them. Today I use both to build educational platforms, management systems, and AI agent workflows.",
      pt: "Comecei na informática, me formei em Física e fui professor antes de trabalhar com automação. Da Física, trouxe o hábito de entender o problema antes de propor a solução. Da sala de aula, o de explicar sem complicar. Hoje uso os dois para criar plataformas educativas, sistemas de gestão e fluxos com agentes de IA."
    },
    ferramentas: { en: "Tools", pt: "Ferramentas" },
    contatoTitulo: { en: "Let's talk", pt: "Vamos conversar?" },
    contatoTexto: { en: "Reach me on LinkedIn or WhatsApp.", pt: "Fale comigo pelo LinkedIn ou pelo WhatsApp." },
    linkedin: { en: "Message me on LinkedIn", pt: "Falar pelo LinkedIn" },
    whatsapp: { en: "Chat on WhatsApp", pt: "Chamar no WhatsApp" },
    porEmail: { en: "Or by email:", pt: "Ou por e-mail:" },
    copiar: { en: "Copy email", pt: "Copiar e-mail" },
    copiado: { en: "Copied", pt: "Copiado" },
    selecionado: { en: "Selected, press Ctrl+C", pt: "Selecionado, use Ctrl+C" },
    topo: { en: "Back to top", pt: "Voltar ao topo" },
    inicioTrajetoria: { en: "Where it started", pt: "Início da trajetória" },
    oi: { en: "Hi!", pt: "Oi!" },
    privado: { en: "Private", pt: "Privado" },

    // Seção do agente de IA (#agente)
    agTitulo: { en: "AI Assistant for Repetitive Tasks", pt: "Assistente de IA para Tarefas Repetitivas" },
    agSubtitulo: { en: "An agent that checks information, organizes priorities, and turns every mistake into prevention.", pt: "Um agente que confere informações, organiza prioridades e transforma cada erro em prevenção." },
    agApi: { en: "REST APIs", pt: "APIs REST" },
    agProblema: { en: "The problem", pt: "O problema" },
    agProblemaTexto: { en: "Repetitive routines involve lots of small details: records, dates, links, and codes. A single wrong detail can cause rework or compromise the result.", pt: "Rotinas repetitivas envolvem muitos detalhes pequenos: registros, datas, links e códigos. Um único detalhe errado pode gerar retrabalho ou comprometer o resultado." },
    agComo: { en: "How it works", pt: "Como funciona" },
    agEtapa1: { en: "Sources", pt: "Fontes" },
    agEtapa1Texto: { en: "spreadsheets, checklists, and other systems", pt: "planilhas, checklists e outros sistemas" },
    agEtapa2: { en: "AI agent", pt: "Agente de IA" },
    agEtapa2Texto: { en: "reads the data and follows documented processes", pt: "lê os dados e segue processos documentados" },
    agEtapa3: { en: "Checking", pt: "Conferência" },
    agEtapa3Texto: { en: "compares each item with the official source", pt: "compara cada item com a fonte oficial" },
    agEtapa4: { en: "Human approval", pt: "Aprovação humana" },
    agEtapa4Texto: { en: "critical actions only happen with confirmation", pt: "ações críticas só acontecem com confirmação" },
    agFaz: { en: "What it does", pt: "O que ele faz" },
    agCard1: { en: "Data validation", pt: "Validação de dados" },
    agCard1Texto: { en: "Checks dates, links, and codes before they are used and points out exactly what to fix.", pt: "Confere datas, links e códigos antes do uso e aponta exatamente o que corrigir." },
    agCard2: { en: "Daily planning", pt: "Organização do dia" },
    agCard2Texto: { en: "Reads spreadsheets and checklists and organizes the day's priorities.", pt: "Lê planilhas e checklists e organiza as prioridades do dia." },
    agCard3: { en: "Learning from mistakes", pt: "Aprendizado com erros" },
    agCard3Texto: { en: "Records the cause of each mistake and creates a rule so it doesn't happen again.", pt: "Registra a causa de cada erro e cria uma regra para que ele não se repita." },
    agDemo: { en: "See it in action", pt: "Veja na prática" },
    agEmail1: { en: "Record 1: Supplier meeting", pt: "Registro 1: Reunião com fornecedor" },
    agData1: { en: "\"Wednesday, March 10\"", pt: "\"quarta-feira, 10/03\"" },
    agEmail2: { en: "Record 2: Report delivery", pt: "Registro 2: Entrega de relatório" },
    agData2: { en: "\"Thursday, March 10\"", pt: "\"quinta-feira, 10/03\"" },
    agEmail3: { en: "Record 3: Equipment maintenance", pt: "Registro 3: Manutenção de equipamento" },
    agData3: { en: "\"Friday, March 12\"", pt: "\"sexta-feira, 12/03\"" },
    agAprovado: { en: "Approved ✅", pt: "Aprovado ✅" },
    agPendencia: { en: "Issue ⛔", pt: "Pendência ⛔" },
    agErro2: { en: "The weekday doesn't match the date. Change \"Thursday\" to \"Wednesday\".", pt: "O dia da semana não bate com a data. Trocar \"quinta-feira\" por \"quarta-feira\"." },
    agErro3: { en: "Typo in the priority. Change \"hihg\" to \"high\".", pt: "Erro de digitação na prioridade. Trocar \"hihg\" por \"high\"." },
    agValidar: { en: "Validate records", pt: "Validar registros" },
    agValidando: { en: "Validating…", pt: "Validando…" },
    agResumo: { en: "1 approved, 2 with issues.", pt: "1 aprovado, 2 com pendências." },
    agRecomecar: { en: "Start over", pt: "Recomeçar" },
    agLegenda: { en: "Simulation with fictional data.", pt: "Simulação com dados fictícios." },
    agPapel: { en: "My role in the project", pt: "Meu papel no projeto" },
    agPapel1: { en: "Mapped and documented the processes", pt: "Mapeei e documentei os processos" },
    agPapel2: { en: "Defined the validation and safety rules", pt: "Defini as regras de validação e de segurança" },
    agPapel3: { en: "Led the creation of the scripts and integrations with AI support", pt: "Conduzi a criação dos scripts e das integrações com apoio de IA" },
    agPapel4: { en: "I review and approve critical actions", pt: "Reviso e aprovo as ações críticas" },
    agFim: { en: "AI does the repetitive checking. The final decision is still human.", pt: "A IA faz a conferência repetitiva. A decisão final continua sendo humana." },
    agFale: { en: "Get in touch", pt: "Fale comigo" }
  },

  // Sem link, o cartão mostra o selo "Privado". detalhes: seção desta página que explica o projeto (opcional).
  projetos: [
    { titulo: "LevelUp Fís", cor: "ardosia", imagem: "imagens/levelup-fis.webp",
      resumo: { en: "Live educational physics platform featuring gamified visual summaries and interactive simulations.", pt: "Plataforma de ensino de Física no ar, com resumos visuais gamificados e simulações interativas." },
      ferramentas: ["Vanilla JS", "HTML/CSS", "KaTeX", "Canvas/SVG", "Python (FastAPI)", "Supabase (PostgreSQL)", "Flutter/Dart (Android)"],
      link: "https://levelupfis.com.br", textoLink: { en: "Visit site", pt: "Abrir site" } },
    { titulo: { en: "Claude Code Automation Agent", pt: "Agente de Automação com Claude Code" }, cor: "azul", arte: "fluxo",
      resumo: { en: "Agentic workflow system that automates repetitive digital tasks, using structured prompts, input/output schemas, deterministic validation checks, and external scripts and API integrations.", pt: "Sistema de fluxos com agentes que automatiza tarefas digitais repetitivas, com prompts estruturados, esquemas de entrada e saída, validações determinísticas e integrações com scripts e APIs externas." },
      ferramentas: ["Claude Code", "Python", "Node.js", { en: "REST APIs / Webhooks", pt: "APIs REST / Webhooks" }, "Google Apps Script"],
      detalhes: "#agente", textoDetalhes: { en: "Details", pt: "Detalhes" } },
    { titulo: { en: "Jewelry Store Management System", pt: "Sistema de Gestão para Joalheria" }, cor: "rosa", imagem: "imagens/joalheria.webp", nota: { en: "Screenshot with fictional data.", pt: "Tela com dados fictícios." },
      resumo: { en: "Custom management system built for a jewelry store: inventory, sales, consignment cases, commissions, barcode labels, and PDF reports.", pt: "Sistema de gestão sob medida para uma joalheria: estoque, vendas, maletas consignadas, comissões, etiquetas com código de barras e relatórios em PDF." },
      ferramentas: ["Python", "SQLite", "HTML/CSS", "Vanilla JS", "ReportLab", "Pillow", "openpyxl"],
      link: "https://github.com/jonathanFesan/jewerlysys", textoLink: { en: "View code", pt: "Ver código" } }
  ],

  // ano: rótulo curto na curva    periodo: datas completas, acima do título
  // altura: posição do ponto na curva, de 0 (baixo) a 100 (alto)
  // atual: marco que aparece selecionado quando a página abre
  trajetoria: [
    { ano: "2015", periodo: "2015–2017", altura: 18,
      titulo: { en: "Technical Degree in Informatics", pt: "Técnico em Informática" },
      texto: { en: "ETEC Dep. Estadual Salim Sedeh. Where I built my foundation: programming logic, object orientation, C#, C++, databases, and networking.", pt: "ETEC Dep. Estadual Salim Sedeh. Ali construí a base: lógica, orientação a objetos, C#, C++, bancos de dados e redes." } },
    { ano: "2018", periodo: "2018–2022", altura: 44,
      titulo: { en: "Teaching Degree in Physics", pt: "Licenciatura em Física" },
      texto: { en: "UFSCar, Araras campus. Advanced math, classical and modern physics, and my first Python simulations, with my own scripts to validate wave equations.", pt: "UFSCar, Campus Araras. Matemática avançada, física clássica e moderna e minhas primeiras simulações em Python, com scripts próprios para validar equações de ondas." } },
    { ano: "2023", periodo: "2023–2024", altura: 36,
      titulo: { en: "Physics & Robotics Teacher", pt: "Professor de Física e Robótica" },
      texto: { en: "Taught Physics and basic programming with Scratch. On the side, I built my first automations: grade sheets and lesson plans with Excel and JavaScript in Google Sheets.", pt: "Ensinei Física e programação básica com Scratch. Em paralelo, fiz minhas primeiras automações: planilhas de notas e planos de aula com Excel e JavaScript no Google Sheets." } },
    { ano: "2025", periodo: { en: "Late 2025–Present", pt: "Fim de 2025–Atual" }, altura: 64,
      titulo: { en: "Digital Operations & Automations at Hashtag Treinamentos", pt: "Operações Digitais e Automações na Hashtag Treinamentos" },
      texto: { en: "Remote role in digital operations, working with multi-step processes.", pt: "Trabalho remoto com operações digitais e processos de várias etapas." } },
    { ano: "2026", periodo: "2026", altura: 90, atual: true,
      titulo: { en: "AI agent workflows and shipped projects", pt: "Fluxos com agentes de IA e projetos entregues" },
      texto: { en: "Built LevelUp Fís, Claude Code automation workflows, and the Jewelry Store Management System.", pt: "Criei o LevelUp Fís, fluxos de automação com Claude Code e o Sistema de Gestão para Joalheria." } }
  ],

  ferramentas: [
    { nome: "Python", uso: { en: "Back ends and automation", pt: "Servidores e automação" }, cor: "violeta" },
    { nome: "Claude Code", uso: { en: "Agent workflows", pt: "Fluxos com agentes" }, cor: "rosa" },
    { nome: "JavaScript", uso: { en: "Interaction and animation", pt: "Interação e animação" }, cor: "azul" },
    { nome: { en: "HTML & CSS", pt: "HTML e CSS" }, uso: { en: "Responsive interfaces", pt: "Interfaces responsivas" }, cor: "rosa" },
    { nome: { en: "SQL & Supabase", pt: "SQL e Supabase" }, uso: { en: "Databases", pt: "Banco de dados" }, cor: "azul" },
    { nome: "Git", uso: { en: "Version control", pt: "Controle de versão" }, cor: "violeta" }
  ]
};
