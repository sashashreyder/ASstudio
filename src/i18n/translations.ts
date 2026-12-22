import type { Language } from "./language";

interface ServiceCopy {
  index: string;
  title: string;
  text: string;
}

interface Copy {
  meta: { title: string; description: string; imageAlt: string };
  nav: {
    services: string;
    work: string;
    about: string;
    process: string;
    products: string;
    proposal: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    themeToLight: string;
    themeToDark: string;
    skip: string;
    newTab: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2: string;
    lead: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    whatsapp: string;
  };
  services: {
    eyebrow: string;
    title: string;
    brief: string;
    briefBefore: string;
    briefLink: string;
    briefAfter: string;
    scope: string;
    brand: ServiceCopy;
    web: ServiceCopy;
    commercial: ServiceCopy;
    ai: ServiceCopy;
    education: ServiceCopy & { lead: string; examples: string[] };
    special: ServiceCopy;
    closeTitle: string;
    closeBody: string;
    closeDetail: string;
    proposal: string;
    whatsapp: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    note: string;
    imageAlt: string;
    carousel: string;
    pause: string;
    play: string;
    previous: string;
    next: string;
    openProject: string;
    openingPdf: string;
  };
  about: {
    eyebrow: string;
    line1: string;
    line2: string;
    paragraphs: string[];
  };
  goods: {
    eyebrow: string;
    status: string;
    title: string;
    body: string;
    next: string;
    cta: string;
  };
  process: {
    eyebrow: string;
    title: string;
    steps: { title: string; text: string }[];
    cta: string;
    whatsapp: string;
    reviewsTitle: string;
    reviews: { name: string; business: string; text: string }[];
  };
    footer: {
    place: string;
    remoteWork: string;
    instagram: string;
    facebook: string;
    whatsapp: string;
    kofi: string;
  };
}

export const translations: Record<Language, Copy> = {
  pt: {
    meta: {
      title: "AS Studio by Aleksandra Shreider — Design, desenvolvimento e soluções criativas",
      description:
        "AS Studio by Aleksandra Shreider é um estúdio criativo independente em São Paulo. Design gráfico, desenvolvimento web, conteúdo comercial e experiências digitais sob medida.",
      imageAlt: "Render arquitetônico de uma fachada residencial moderna ao entardecer",
    },
    nav: {
      services: "Serviços",
      work: "Trabalhos",
      about: "Sobre",
      process: "Processo",
      products: "Produtos digitais",
      proposal: "Peça uma proposta",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      language: "Idioma",
      themeToLight: "Mudar para o modo claro",
      themeToDark: "Mudar para o modo escuro",
      skip: "Ir para o conteúdo",
      newTab: "abre em uma nova aba",
    },
    hero: {
      eyebrow: "Estúdio independente · São Paulo",
      line1: "Design, desenvolvimento",
      line2: "e soluções criativas.",
      lead: "Um estúdio para design, código e visuais — sem intermediários, só projeto pronto.",
      body: "Da primeira ideia ao projeto pronto.",
      primaryCta: "Peça uma proposta",
      secondaryCta: "Explorar meu trabalho",
      whatsapp: "Ou fale comigo no WhatsApp",
    },
    services: {
      eyebrow: "Serviços",
      title: "Uma proposta melhor começa com um briefing claro.",
      brief:
        "Conte um pouco do seu projeto no briefing. Assim eu entendo seus objetivos, requisitos e expectativas antes da conversa, e consigo responder com ideias mais pertinentes e uma proposta personalizada.",
      briefBefore:
        "Eu leio os envios o mais rápido que consigo. Se você tiver alguma dúvida antes de começar, pode ",
      briefLink: "me chamar no WhatsApp",
      briefAfter: ".",
      scope: "Cada projeto tem escopo e preço individuais.",
      brand: {
        index: "01",
        title: "Marca e design gráfico",
        text: "Identidades visuais, cartões de visita, banners, materiais de marketing, design para redes sociais, apresentações, pitch decks, cardápios e outros materiais de comunicação visual. Design que torna a marca reconhecível e a informação mais fácil de entender.",
      },
      web: {
        index: "02",
        title: "Sites e experiências digitais",
        text: "Sites sob medida, landing pages, portfólios, design de UX/UI, interfaces responsivas, experiências web interativas e desenvolvimento front-end. Do conceito e do design ao desenvolvimento e à publicação.",
      },
      commercial: {
        index: "03",
        title: "Visuais comerciais e conteúdo",
        text: "Imagens de produto, composições comerciais, visualizações técnicas, imagens no estilo render, campanhas visuais e vídeos promocionais. Uno direção criativa, edição de imagem e as ferramentas digitais certas para chegar num conteúdo visual bem acabado.",
      },
      ai: {
        index: "05",
        title: "IA e soluções criativas",
        text: "Produção visual com apoio de IA, fluxos de trabalho criativos, adaptação de conteúdo, ferramentas digitais e experimentos sob medida. A IA é uma das formas de trabalhar — útil quando melhora o resultado, e sempre com direção.",
      },
      education: {
        index: "04",
        title: "Soluções educacionais e interativas",
        lead: "O seu jeito de ensinar. Os seus alunos. A sua própria experiência de aprendizagem digital.",
        text: "Crio sites e materiais interativos de aprendizagem a partir das suas aulas, do seu método e do que os alunos precisam — não dos limites de um template genérico.",
        examples: [
          "Sites de aula personalizados",
          "Plataformas educacionais interativas",
          "Exercícios, jogos e quizzes digitais",
          "Materiais de aprendizagem personalizados",
          "Conteúdo adaptado a idades, níveis e objetivos diferentes",
          "Experiências educacionais com a identidade da sua marca",
          "Recursos para ensino e apostilas digitais",
        ],
      },
      special: {
        index: "06",
        title: "Projetos especiais e sob medida",
        text: "Localização entre inglês, português brasileiro e russo, publicações digitais, cursos, materiais editoriais, apresentações, ideias fora do comum e projetos que atravessam mais de uma disciplina.",
      },
      closeTitle: "Tem outra coisa em mente?",
      closeBody:
        "Nem todo projeto cabe numa categoria pronta. Se você tem uma ideia própria ou precisa de uma solução sob medida, eu topo ajudar a tirar isso do papel.",
      closeDetail:
        "Preencha o briefing para eu analisar o que você precisa e voltar com uma proposta mais específica.",
      proposal: "Preencha o briefing",
      whatsapp: "Fale comigo no WhatsApp",
    },
    portfolio: {
      eyebrow: "Trabalhos",
      title: "Trabalhos selecionados",
      note: "Uma seleção de trabalhos anteriores. Mais projetos em breve.",
      imageAlt: "Trabalho do portfólio",
      carousel: "Carrossel de trabalhos selecionados",
      pause: "Pausar carrossel",
      play: "Retomar carrossel",
      previous: "Projeto anterior",
      next: "Próximo projeto",
      openProject: "Abrir projeto",
      openingPdf:
        "Abrindo a apresentação do projeto. Use os controles do navegador para voltar ao site.",
    },
    about: {
      eyebrow: "Sobre",
      line1: "Oi, sou a Aleksandra.",
      line2: "Faço ideias acontecerem.",
      paragraphs: [
        "Sou uma especialista criativa independente, baseada em São Paulo, e atendo clientes no mundo todo.",
        "Minha trajetória passou por coisas bem diferentes: papelada de escritório, um negócio de hospitalidade, design de sites e estudos de inteligência artificial e gestão de risco.",
        "No caminho, descobri que o que eu mais gosto é resolver problemas, aprender coisa nova e achar um jeito criativo de fazer as coisas funcionarem.",
        "Levo essa curiosidade e essa versatilidade para cada projeto, seja uma tarefa criativa pequena ou uma experiência digital mais complexa.",
        "Trabalho diretamente com os clientes e me adapto às necessidades, preferências e prazos de cada um. Dá para falar comigo no meio do caminho — dúvidas, ideias ou mudanças.",
      ],
    },
    goods: {
      eyebrow: "Studio / Goods",
      status: "Loja em breve",
      title: "Soluções digitais prontas para o dia a dia.",
      body: "Studio / Goods é a minha coleção em crescimento de produtos digitais, recursos educacionais, atividades para imprimir, ferramentas criativas e designs para download.",
      next: "Uma nova coleção de produtos está em desenvolvimento.",
      cta: "Explorar o Studio / Goods",
    },
    process: {
      eyebrow: "Processo",
      title: "Como funciona",
      steps: [
        {
          title: "Compartilhe o briefing",
          text: "Conte sobre o projeto, os objetivos, as referências e o prazo.",
        },
        {
          title: "Receba uma proposta",
          text: "Eu analiso o que você precisa e retorno com um caminho, um escopo e um preço pensados para o seu caso.",
        },
        {
          title: "Vamos tirar do papel",
          text: "Desenvolvemos e refinamos o projeto juntos, com comunicação clara o tempo todo.",
        },
      ],
      cta: "Peça uma proposta",
      whatsapp: "Ou fale comigo no WhatsApp",
      reviewsTitle: "O que dizem",
      reviews: [
        {
          name: "Oksana K.",
          business: "Educação & EdTech",
          text: "Desenvolvemos juntos dezenas de materiais educacionais interativos e aplicações personalizadas em React. A combinação entre design, conteúdo e implementação técnica tornou o aprendizado mais dinâmico e permitiu criar experiências adaptadas às necessidades dos estudantes.",
        },
        {
          name: "Marcos Ferreira",
          business: "Produtos Industriais B2B",
          text: "Precisávamos de apresentações comerciais e materiais visuais para demonstrar produtos técnicos a clientes corporativos. Os renders e a estrutura visual ajudaram a apresentar informações complexas de forma clara e profissional, contribuindo para negociações com grandes parceiros.",
        },
        {
          name: "Rodrigo Mendes",
          business: "Engenharia & Soluções Industriais",
          text: "Os renders técnicos facilitaram a visualização dos produtos e modernizaram significativamente nossa comunicação visual. O resultado foi tão positivo que posteriormente ampliamos a colaboração para o desenvolvimento de um novo site corporativo.",
        },
      ],
    },
    footer: {
      place: "São Paulo, Brasil",
      remoteWork: "Atendimento remoto para o mundo todo",
      instagram: "AS Studio no Instagram",
      facebook: "AS Studio no Facebook",
      whatsapp: "Falar com a AS Studio no WhatsApp",
      kofi: "Apoie meu trabalho",
    },
  },
  en: {
    meta: {
      title: "AS Studio by Aleksandra Shreider — Design, development and creative solutions",
      description:
        "AS Studio by Aleksandra Shreider is an independent creative studio in São Paulo. Graphic design, web development, commercial content and custom digital experiences.",
      imageAlt: "Architectural render of a modern residential facade at dusk",
    },
    nav: {
      services: "Services",
      work: "Selected Work",
      about: "About",
      process: "Process",
      products: "Digital Products",
      proposal: "Get a proposal",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      skip: "Skip to content",
      newTab: "opens in a new tab",
    },
    hero: {
      eyebrow: "Independent studio · São Paulo",
      line1: "Design, development",
      line2: "& creative solutions.",
      lead: "One studio for design, code, and visuals — no middlemen, just finished work.",
      body: "From a first idea to a finished project.",
      primaryCta: "Get a proposal",
      secondaryCta: "Explore my work",
      whatsapp: "Or message me on WhatsApp",
    },
    services: {
      eyebrow: "Services",
      title: "A better proposal starts with a clear brief.",
      brief:
        "Tell me a little about your project through the project brief. This helps me understand your goals, requirements and expectations before we speak, so I can respond with more relevant ideas and a personalized proposal.",
      briefBefore:
        "I review submissions as quickly as possible. If you have any questions before getting started, feel free to ",
      briefLink: "message me on WhatsApp",
      briefAfter: ".",
      scope: "Each project is scoped and priced individually.",
      brand: {
        index: "01",
        title: "Brand & Graphic Design",
        text: "Visual identities, business cards, banners, marketing materials, social media design, presentations, pitch decks, menus and other visual communication materials. Design that makes brands recognizable and information easier to understand.",
      },
      web: {
        index: "02",
        title: "Websites & Digital Experiences",
        text: "Custom websites, landing pages, portfolios, UX/UI design, responsive interfaces, interactive web experiences and front-end development. From concept and design to development and launch.",
      },
      commercial: {
        index: "03",
        title: "Commercial Visuals & Content",
        text: "Product imagery, commercial compositions, technical visualizations, render-style images, visual campaigns and promotional video content. I combine creative direction, image editing and the right digital tools to create polished visual content.",
      },
      ai: {
        index: "05",
        title: "AI & Creative Solutions",
        text: "AI-assisted visual production, creative workflows, content adaptation, digital tools and custom creative experiments. AI is one of the ways I work — useful when it improves the result, and always directed.",
      },
      education: {
        index: "04",
        title: "Educational & Interactive Solutions",
        lead: "Your teaching style. Your students. Your own digital learning experience.",
        text: "I create interactive learning websites and materials built around your actual lessons, teaching methods and students' needs — not the limitations of a generic template.",
        examples: [
          "Personalized lesson websites",
          "Interactive educational platforms",
          "Digital exercises, games and quizzes",
          "Personalized learning materials",
          "Content adapted to different ages, levels and learning goals",
          "Branded educational experiences",
          "Teaching resources and digital workbooks",
        ],
      },
      special: {
        index: "06",
        title: "Special & Custom Projects",
        text: "Localization between English, Brazilian Portuguese and Russian, digital publications, courses, editorial materials, presentations, unusual creative ideas and multidisciplinary projects.",
      },
      closeTitle: "Have something else in mind?",
      closeBody:
        "Not every project fits into a predefined category. If you have your own idea or need a custom solution, I'd love to help you bring it to life.",
      closeDetail:
        "Complete the project brief so I can review your requirements and get back to you with a more specific proposal.",
      proposal: "Fill out the project brief",
      whatsapp: "Message me on WhatsApp",
    },
    portfolio: {
      eyebrow: "Work",
      title: "Selected Work",
      note: "A selection of my previous work. More projects coming soon.",
      imageAlt: "Portfolio project",
      carousel: "Selected work carousel",
      pause: "Pause carousel",
      play: "Play carousel",
      previous: "Previous project",
      next: "Next project",
      openProject: "Open project",
      openingPdf:
        "Opening project presentation. Use your browser’s back or tab controls to return to the site.",
    },
    about: {
      eyebrow: "About",
      line1: "Hi, I'm Aleksandra.",
      line2: "I make ideas happen.",
      paragraphs: [
        "I'm an independent creative specialist based in São Paulo, Brazil, working with clients worldwide.",
        "My career has taken me through everything from office paperwork and running a hospitality business to designing websites and studying artificial intelligence and risk management.",
        "Along the way, I've discovered that what I enjoy most is solving problems, learning new things and finding creative ways to make things work.",
        "I bring that curiosity and versatility to every project, whether it's a small creative task or a complex digital experience.",
        "I work directly with my clients and adapt to their needs, preferences and timelines. You can always reach out with questions, ideas or changes along the way.",
      ],
    },
    goods: {
      eyebrow: "Studio / Goods",
      status: "Shop launching soon",
      title: "Ready-to-use digital solutions for everyday life.",
      body: "Studio / Goods is my growing collection of digital products, educational resources, printable activities, creative tools and downloadable designs.",
      next: "A new collection of products is currently in development.",
      cta: "Explore Studio / Goods",
    },
    process: {
      eyebrow: "Process",
      title: "How it works",
      steps: [
        {
          title: "Share your brief",
          text: "Tell me about your project, goals, references and timeline.",
        },
        {
          title: "Receive a proposal",
          text: "I'll review your requirements and get back to you with a personalized approach, scope and pricing.",
        },
        {
          title: "Bring it to life",
          text: "We'll develop and refine your project together, with clear communication throughout the process.",
        },
      ],
      cta: "Get a proposal",
      whatsapp: "Or message me on WhatsApp",
      reviewsTitle: "What clients say",
      reviews: [
        {
          name: "Oksana K.",
          business: "Education & EdTech",
          text: "We developed dozens of interactive educational materials and custom React applications together. The combination of design, content, and technical implementation made learning more dynamic and allowed us to create experiences tailored to students’ needs.",
        },
        {
          name: "Marcos Ferreira",
          business: "Industrial B2B Products",
          text: "We needed sales presentations and visual materials to showcase technical products to corporate clients. The renders and visual structure helped present complex information clearly and professionally, supporting negotiations with major partners.",
        },
        {
          name: "Rodrigo Mendes",
          business: "Engineering & Industrial Solutions",
          text: "The technical renders made it easier to visualize our products and significantly modernized our visual communication. The results were so positive that we later expanded our collaboration to develop a new corporate website.",
        },
      ],
    },
    footer: {
      place: "São Paulo, Brazil",
      remoteWork: "Remote work worldwide",
      instagram: "AS Studio on Instagram",
      facebook: "AS Studio on Facebook",
      whatsapp: "Contact AS Studio on WhatsApp",
      kofi: "Support my work",
    },
  },
};

export type Translations = Copy;
