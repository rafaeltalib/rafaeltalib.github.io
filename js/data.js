/* Conteúdo do portfólio. Para atualizar o site, edite só este arquivo (ou peça ao Claude). */
window.SITE = {
  contato: {
    email: "rafaeltalib01@gmail.com",
    instagram: "https://instagram.com/rafael.talib",
    imdb: "https://www.imdb.com/pt/name/nm17096704/"
  },
  areas: [
    { id: "todos", nome: "Todos" },
    { id: "producao", nome: "Produção" },
    { id: "direcao", nome: "Direção" },
    { id: "fotografia", nome: "Fotografia" },
    { id: "edicao", nome: "Edição e cor" },
    { id: "arte", nome: "Arte e cena" },
    { id: "estudo-ia", nome: "Estudo IA" },
    { id: "outros", nome: "Outros" },
    { id: "sobre", nome: "Sobre" }
  ],
  /* ordem dentro de cada área = ordem dos cards */
  ordem: {
    todos: ["nando-viana", "habeas-corpus", "piadocas", "tv-cultura", "after-movie", "kinoforum", "descriacao", "savannah-bay", "firme", "deixa-joao", "valentina", "uma-praia", "series-verticais", "benegripe", "noites-mal-dormidas", "vestido-de-noiva", "eclipse", "estudo-pensao", "alem-do-palco"],
    producao: ["nando-viana", "habeas-corpus", "piadocas", "after-movie", "valentina", "uma-praia", "benegripe", "series-verticais", "firme", "deixa-joao"],
    direcao: ["kinoforum", "savannah-bay", "descriacao", "deixa-joao", "alem-do-palco"],
    fotografia: ["nando-viana", "after-movie", "kinoforum", "noites-mal-dormidas", "vestido-de-noiva"],
    edicao: ["nando-viana", "after-movie"],
    outros: ["tv-cultura", "sangue-quente", "ativa-td", "monstercam", "mostra-48"],
    arte: ["eclipse"],
    "estudo-ia": ["estudo-pensao"]
  },
  trabalhos: {
    "habeas-corpus": {
      titulo: "Habeas Corpus", ano: "2026",
      papel: "Assistente de produção de locação",
      tipo: "Série Netflix · Café Royal · direção geral de Luiz Villaça · gravada de dezembro de 2025 a março de 2026",
      cover: { src: "assets/img/habeas-capa.jpg", pos: "50% 30%" },
      texto: [
        "Responsável pela abertura das locações, pelas vistorias e pela interlocução entre a equipe e os proprietários dos espaços, resolvendo imprevistos durante as diárias.",
        "Quando uma locação muito específica foi perdida de última hora, com três diárias em risco e uma semana para repor, percorreu de carro edifícios com o perfil procurado e, por indicação de uma arquiteta, chegou à gerência do prédio que acabou sendo utilizado."
      ],
      midia: [
        { t: "img", src: "assets/img/habeas-corpus-01.jpg" },
        { t: "img", src: "assets/img/habeas-corpus-02.jpg" },
        { t: "img", src: "assets/img/habeas-corpus-03.jpg" }
      ]
    },
    "piadocas": {
      titulo: "Piadocas", ano: "2026",
      papel: "Produtor audiovisual",
      tipo: "Conteúdo vertical para Instagram",
      links: [{ txt: "Ver o perfil no Instagram", url: "https://www.instagram.com/piadocas/" }],
      cover: { src: "assets/img/piadocas-poster-ilha.jpg", pos: "50% 30%" },
      preview: "assets/vid/prev/piadocas.mp4",
      texto: [
        "Responsável pela produção integral dos conteúdos do Piadocas, perfil associado ao humorista Matheus Ceará, incluindo planejamento, orçamento e realização."
      ],
      midia: [
        { t: "video", src: "assets/vid/piadocas-ilha.mp4", poster: "assets/img/piadocas-poster-ilha.jpg", cap: "Ilha" },
        { t: "video", src: "assets/vid/piadocas-bolinho.mp4", poster: "assets/img/piadocas-poster-bolinho.jpg", cap: "Bolinho" },
        { t: "video", src: "assets/vid/piadocas-cerca.mp4", poster: "assets/img/piadocas-poster-cerca.jpg", cap: "Cerca elétrica" },
        { t: "video", src: "assets/vid/piadocas-genro.mp4", poster: "assets/img/piadocas-poster-genro.jpg", cap: "Genro ginecologista" }
      ]
    },
    "valentina": {
      titulo: "Valentina", ano: "2025",
      papel: "Produtor executivo e diretor de produção",
      tipo: "Videoclipe de Giovana Moraes",
      cover: { src: "assets/img/valentina-capa.jpg", pos: "50% 35%" },
      texto: [
        "Responsável pelo orçamento e pelas contratações, pela logística, pelo aluguel de equipamentos, locação e estúdio, e pela gestão de pagamentos e contratos."
      ],
      midia: [
        { t: "yt", id: "Ilx1KhGw1O0", cap: "Videoclipe" },
        { t: "img", src: "assets/img/valentina-capa.jpg" }, { t: "img", src: "assets/img/valentina-01.jpg" }, { t: "img", src: "assets/img/valentina-02.jpg" },
        { t: "img", src: "assets/img/valentina-04.jpg" },
        { t: "img", src: "assets/img/valentina-05.jpg" }, { t: "img", src: "assets/img/valentina-06.jpg" },
        { t: "img", src: "assets/img/valentina-08.jpg" },
        { t: "img", src: "assets/img/valentina-09.jpg" }, { t: "img", src: "assets/img/valentina-10.jpg" }
      ]
    },
    "uma-praia": {
      titulo: "Uma Praia em Nossas Vidas", ano: "2025",
      papel: "Assistente de transporte",
      tipo: "Longa-metragem",
      cover: { src: "assets/img/uma-praia-poster.jpg", pos: "50% 30%" },
      texto: [
        "Responsável pela prestação de contas do transporte, com apoio ao mapa de transporte e coordenação dos veículos da produção: maquinária, elétrica, câmera, van de som, van de equipe, carros de elenco e motoboys."
      ],
      midia: [{ t: "img", src: "assets/img/uma-praia-poster.jpg" }].concat([1, 2, 3, 4, 5, 6].map(i => ({ t: "video", src: `assets/vid/praia-${i}.mp4`, cap: i === 1 ? "Bastidores" : "" })))
    },
    "benegripe": {
      titulo: "Benegripe", ano: "2025",
      papel: "Assistente de locação",
      tipo: "Publicidade",
      cover: { src: "assets/img/benegripe-cover.jpg", pos: "50% 25%" },
      texto: [
        "Responsável pela abertura do set, pela vistoria da locação e pelo contato com o proprietário do espaço durante as gravações."
      ],
      midia: [{ t: "video", src: "assets/vid/benegripe.mp4", cap: "Bastidores" }]
    },
    "after-movie": {
      titulo: "After Movie", ano: "2026",
      papel: "Filmmaker",
      tipo: "Vídeos de eventos para empresas",
      cover: { src: "assets/img/aftermovie-capa.jpg", pos: "50% 40%" },
      texto: [
        "O after movie é o vídeo curto que resume um evento pelos seus melhores momentos, com ritmo de clipe, imagem cuidada e edição dinâmica, pensado para circular nas redes depois da festa.",
        "Rafael Talib cuida de todo o processo: roteiro, fotografia e edição. Os vídeos são produzidos para empresas e cada um leva o nome do evento."
      ],
      midia: [
        { t: "video", src: "assets/vid/aftermovie-baile-objetivo.mp4", poster: "assets/img/aftermovie-poster-baile-objetivo.jpg", cap: "Baile Objetivo E10" },
        { t: "video", src: "assets/vid/aftermovie-colacao-cotil.mp4", poster: "assets/img/aftermovie-poster-colacao-cotil.jpg", cap: "Colação Cotil" },
        { t: "video", src: "assets/vid/aftermovie-colacao-ana.mp4", poster: "assets/img/aftermovie-poster-colacao-ana.jpg", cap: "Colação Ana" }
      ]
    },
    "estudo-pensao": {
      titulo: "Fez 18, acabou a pensão?", ano: "2026",
      papel: "Criação, direção e animação",
      tipo: "Estudo IA · vídeo didático para Instagram",
      cover: { src: "assets/img/estudoia-capa.jpg", pos: "50% 40%" },
      texto: [
        "Este vídeo é um estudo: um teste de como transformar um tema jurídico complexo em um vídeo curto, vertical e fácil de entender, no formato dos conteúdos didáticos de Instagram.",
        "O tema é a pensão alimentícia. Quando o filho faz 18 anos, a pensão não termina automaticamente: segundo a Súmula 358 do STJ, é preciso uma decisão judicial, e o filho tem o direito de ser ouvido. Muita gente entende isso errado, com consequências reais para famílias. Por isso o tema serve ao teste: o conteúdo é denso e precisa ser explicado em pouco mais de 30 segundos, com linguagem simples.",
        "O objetivo é desenvolver uma linguagem própria de animação educativa, com personagens recorrentes, identidade visual definida e um método de produção que possa ser repetido. No futuro, o formato pode servir à comunicação institucional e de serviço público, aproximando o cidadão de informações que costumam chegar em linguagem técnica.",
        "Primeiro foi feita uma versão em vetor chapado, para validar roteiro, ritmo e narração. Depois o vídeo migrou para o estilo de recorte de papel, inspirado no teatrinho de papel brasileiro. As peças (personagens, cenários e objetos) foram geradas com IA e tratadas por Rafael Talib. A animação, as sombras suaves, a legenda e a sincronização com a narração foram montadas em código. A narração usa voz sintética (ElevenLabs) e os efeitos sonoros foram sintetizados.",
        "Escolhas de direção ao longo do processo:"
      ],
      lista: [
        "Legenda reposicionada para o primeiro terço do quadro, para não colidir com a interface do Instagram",
        "Cenários desfocados para separar o personagem do fundo",
        "Nenhum símbolo oficial, como brasão ou bandeira",
        "Personagens com os braços junto ao corpo quando parados; ao gesticular, entram braços de tirinha de papel presos por uma tachinha, como articulação de teatrinho"
      ],
      midia: [
        { t: "video", src: "assets/vid/estudoia-pensao.mp4", poster: "assets/img/estudoia-capa.jpg", cap: "Versão final, em recorte de papel" },
        { t: "img", src: "assets/img/estudoia-comparativo.jpg", cap: "Da versão em vetor chapado (acima) ao recorte de papel (abaixo)" }
      ]
    },
    "kinoforum": {
      titulo: "Kinoforum", ano: "2026",
      papel: "Direção e captação de imagem",
      tipo: "Making of de festival de cinema",
      cover: { src: "assets/img/kinoforum-capa.jpg", pos: "50% 30%" },
      texto: [
        "Making of do 37º Kinoforum, Festival Internacional de Curtas de São Paulo, realizado de 20 a 30 de agosto de 2026.",
        "Rafael Talib dirigiu o filme, fez a captação de imagem e realizou as entrevistas. A produção foi pensada com foco na equipe do Kinoforum, as pessoas que organizam e levantam o festival, um olhar que não havia aparecido em outros making-ofs do evento.",
        "Foram cinco dias de filmagem, acompanhando a rotina do festival entre sessões, palestras, laboratórios e a cerimônia de encerramento e premiação."
      ],
      midia: [
        { t: "yt", id: "0NvzHYR3zW8", cap: "Making of completo" },
        { t: "img", src: "assets/img/kinoforum-02.jpg", cap: "Equipe do making of no 37º Kinoforum" },
        { t: "img", src: "assets/img/kinoforum-capa.jpg", cap: "Cartaz do 37º Kinoforum" }
      ]
    },
    "series-verticais": {
      titulo: "Séries verticais", ano: "2024–25",
      papel: "1º e 2º assistente de produção",
      tipo: "Quatro séries para formato vertical · gravadas de dezembro de 2024 a maio de 2025",
      cover: { src: "assets/img/series-01.jpg", pos: "50% 40%" },
      preview: "assets/vid/prev/series.mp4",
      texto: [
        "Responsável pela montagem e pela manutenção da estrutura de set, quase um platô, garantindo condições de gravação para todas as equipes. Negociou com os proprietários das locações e coordenou o deslocamento da estrutura, além da locação e da devolução de equipamentos e infraestrutura.",
        "Em um ritmo de gravação muito rápido, mantinha o planejamento de cinco a seis cenas à frente."
      ],
      lista: [
        "O Retorno da Herdeira Perdida (português), 1º assistente de produção",
        "El Regreso de la Heredera Perdida (espanhol), 2º assistente de produção",
        "O Retorno da Glória do Meu Marido (El Regreso de Mi Esposo a la Grandeza), 2º assistente de produção",
        "Conquistei um Bilionário, 1º assistente de produção"
      ],
      midia: [
        { t: "video", src: "assets/vid/series-herdeira.mp4", poster: "assets/img/series-01.jpg", cap: "O Retorno da Herdeira Perdida, trailer" },
        { t: "video", src: "assets/vid/series-gloria.mp4", poster: "assets/img/series-02.jpg", cap: "O Retorno da Glória do Meu Marido, trailer" },
        { t: "video", src: "assets/vid/series-regreso.mp4", poster: "assets/img/series-03.jpg", cap: "El Regreso de la Heredera Perdida" },
        { t: "img", src: "assets/img/series-04.jpg" },
        { t: "video", src: "assets/vid/series-bilionario.mp4", poster: "assets/img/series-05.jpg", cap: "Conquistei um Bilionário para Ser Meu Marido" },
        { t: "img", src: "assets/img/series-05.jpg" }
      ]
    },
    "firme": {
      titulo: "Firme", ano: "2024",
      papel: "Produtor executivo",
      tipo: "Curta-metragem · selecionado em 15 festivais",
      cover: { src: "assets/img/firme-01.jpg", pos: "50% 30%" },
      texto: [
        "Rogério, um técnico de teatro de meia-idade, está abatido e cansado. No trabalho é criticado pelo desempenho e, apesar da simpatia dos colegas, não vê luz no fim do túnel. Sob estresse e pressão numa tarefa, ele a transforma num ato que decidirá seu futuro, resistindo e lutando por si e pela própria vida.",
        "Responsável pelo orçamento, pelo aluguel de equipamentos, pelas contratações e termos, e pela alimentação, infraestrutura e transporte.",
        "A gravação ocorreu no Teatro Paulo Eiró, teatro municipal de São Paulo, com isenção da São Paulo Film Commission."
      ],
      midia: [
        { t: "img", src: "assets/img/firme-01.jpg" }, { t: "img", src: "assets/img/firme-02.jpg" },
        { t: "img", src: "assets/img/firme-03.jpg" }, { t: "img", src: "assets/img/firme-04.jpg" },
        { t: "img", src: "assets/img/firme-05.jpg" }
      ]
    },
    "deixa-joao": {
      titulo: "Deixa, João", ano: "2024",
      papel: "Direção, produção e roteiro",
      papeis: { producao: "Produção", direcao: "Direção, produção e roteiro" },
      tipo: "Curta-metragem · Pináculo Filmes · selecionado em 9 festivais",
      cover: { src: "assets/img/deixa-joao-01.jpg", pos: "50% 30%" },
      texto: [
        "Rita e João decidem seguir o caminho inverso e fugir da capital em busca de uma vida melhor.",
        "Três diárias, com baixo orçamento, liberdade artística total e colaboração horizontal. Um apagão de quatro dias em São Paulo atingiu uma das diárias, e a solução foi um espelho rebatendo a luz do sol pela janela, que funcionou melhor que os refletores."
      ],
      midia: [
        { t: "img", src: "assets/img/deixa-joao-01.jpg" }, { t: "img", src: "assets/img/deixa-joao-02.jpg" },
        { t: "img", src: "assets/img/deixa-joao-03.jpg" }, { t: "img", src: "assets/img/deixa-joao-04.jpg" }
      ]
    },
    "tv-cultura": {
      titulo: "TV Cultura", ano: "Setembro de 2022 a dezembro de 2023",
      papel: "Estagiário de produção",
      tipo: "Programas Clássicos e Prelúdio",
      cover: { src: "assets/img/tvcultura-01.jpg", pos: "50% 50%" },
      texto: [
        "Estágio de produção nos programas Clássicos e Prelúdio da TV Cultura."
      ],
      midia: [
        { t: "img", src: "assets/img/tvcultura-01.jpg" },
        { t: "video", src: "assets/vid/tvcultura-1.mp4" },
        { t: "img", src: "assets/img/tvcultura-02.jpg" },
        { t: "video", src: "assets/vid/tvcultura-2.mp4" },
        { t: "img", src: "assets/img/tvcultura-03.jpg" },
        { t: "video", src: "assets/vid/tvcultura-3.mp4" },
        { t: "img", src: "assets/img/tvcultura-04.jpg" }
      ]
    },
    "sangue-quente": {
      titulo: "Sangue Quente", ano: "2025", texto_card: true,
      papel: "Assistente de produção",
      tipo: "Documentário para a Netflix (Paranoid)",
      cover: { bg: "#3a2b2b" },
      texto: [
        "Responsável pela logística, incluindo as regras de acesso ao presídio e duas frentes de gravação, em Atibaia e Mogi das Cruzes. Enviou com antecedência as listas de pessoas e equipamentos, orientou a equipe e conferiu a entrada de todos.",
        "Projeto cancelado antes do fim das gravações e não lançado."
      ],
      midia: []
    },
    "ativa-td": {
      titulo: "Ativa T&D", ano: "2020 a 2022", texto_card: true,
      papel: "Produtor de vídeo",
      tipo: "",
      cover: { bg: "#2b3a40" },
      texto: [
        "Produção e pós-produção de vídeos educativos, da organização das demandas à finalização dos materiais. Desenvolvimento de conteúdos audiovisuais voltados à comunicação e ao aprendizado, traduzindo temas e informações complexas em uma linguagem clara, acessível e didática. Atuação também na organização de processos de produção de eventos, documentação de ocorrências e identificação de melhorias operacionais."
      ],
      midia: []
    },
    "monstercam": {
      titulo: "Monstercam", ano: "2024", texto_card: true,
      papel: "Técnico cinematográfico",
      tipo: "Locadora de equipamentos cinematográficos",
      cover: { bg: "#2b3340" },
      texto: [
        "Responsável pela organização e controle operacional de equipamentos audiovisuais, incluindo conferência técnica, preparação de materiais e gestão de retiradas e devoluções. Atendimento a equipes de produção, orientação sobre equipamentos e resolução de demandas operacionais."
      ],
      midia: []
    },
    "mostra-48": {
      titulo: "48ª Mostra Internacional de Cinema de São Paulo", ano: "2024", texto_card: true,
      papel: "Monitor",
      tipo: "",
      cover: { bg: "#40332b" },
      texto: [
        "Monitor na 48ª Mostra Internacional de Cinema de São Paulo."
      ],
      midia: []
    },
    "savannah-bay": {
      titulo: "Savannah Bay é Você", ano: "2026",
      papel: "Assistente de direção",
      tipo: "Peça de teatro · Itaú Cultural",
      cover: { src: "assets/img/savannah-bay-01.jpg", pos: "50% 40%" },
      texto: [
        "Presente em todos os ensaios, responsável pela sala de ensaio e pelas demandas de sistemas, cenário e dispositivos de cena. Realizou cortes no roteiro e registrou os pontos-chave para repasse à equipe.",
        "Na temporada, acompanhou a peça e supervisionou os elementos, sistemas e dispositivos de palco."
      ],
      creditos: "Fotos: Alê Cartan e Giorgio D'Onofrio",
      midia: [
        { t: "img", src: "assets/img/savannah-bay-01.jpg" }, { t: "img", src: "assets/img/savannah-bay-03.jpg" },
        { t: "img", src: "assets/img/savannah-bay-04.jpg" }, { t: "img", src: "assets/img/savannah-bay-05.jpg" },
        { t: "img", src: "assets/img/savannah-bay-02.jpg" }
      ]
    },
    "descriacao": {
      titulo: "Des-criação", ano: "2026",
      papel: "Assistente de direção",
      tipo: "Curta-metragem · Itaú Cultural · direção de André Guerreiro, com Helena Ignez",
      cover: { src: "assets/img/descriacao-01.jpg", pos: "50% 40%" },
      preview: "assets/vid/prev/descriacao.mp4",
      texto: [
        "Organização do set e da ordem do dia, elaboração do plano de filmagem e do cronograma, e comunicação entre direção, produção e equipe técnica."
      ],
      midia: [
        { t: "video", src: "assets/vid/descriacao-1.mp4", cap: "Bastidores" },
        { t: "video", src: "assets/vid/descriacao-2.mp4" }, { t: "video", src: "assets/vid/descriacao-3.mp4" },
        { t: "video", src: "assets/vid/descriacao-4.mp4" }, { t: "video", src: "assets/vid/descriacao-5.mp4" },
        { t: "img", src: "assets/img/descriacao-01.jpg" }, { t: "img", src: "assets/img/descriacao-02.jpg" },
        { t: "img", src: "assets/img/descriacao-03.jpg" }
      ]
    },
    "alem-do-palco": {
      titulo: "Além do Palco", ano: "2022",
      papel: "Direção",
      tipo: "Curta-metragem documental",
      cover: { src: "assets/img/alem-capa.jpg", pos: "50% 50%" },
      texto: [
        "Curta documental realizado na faculdade, a partir de um estudo sobre Eduardo Coutinho, com quatro personagens."
      ],
      midia: [{ t: "img", src: "assets/img/alem-do-palco-01.jpg" }, { t: "img", src: "assets/img/alem-do-palco-02.jpg" }, { t: "img", src: "assets/img/alem-do-palco-03.jpg" }]
    },
    "nando-viana": {
      titulo: "Nando Viana", ano: "2026",
      papel: "Diretor de fotografia, editor e colorista",
      papeis: { producao: "Diretor de fotografia, editor e colorista", fotografia: "Diretor de fotografia", edicao: "Editor de vídeo e colorista" },
      tipo: "Espetáculo multicâmera em 4K · novembro de 2026",
      cover: { src: "assets/img/nando-capa.jpg", pos: "50% 25%" },
      texto: [
        "Direção de fotografia de um espetáculo gravado com cinco câmeras Sony FX3, com responsabilidade por enquadramentos, composição e iluminação, além da configuração e integração dos equipamentos de imagem e som."
      ],
      variantes: {
        edicao: { texto: [
          "Edição e finalização do espetáculo multicâmera em 4K: sincronização, montagem narrativa e seleção de planos no Premiere Pro, e correção de cor e uniformização da imagem no DaVinci Resolve."
        ] }
      },
      midia: [
        { t: "yt", id: "OITdFCPAxdI", cap: "Espetáculo completo" },
        { t: "img", src: "assets/img/nando-viana-01.jpg" }, { t: "img", src: "assets/img/nando-viana-02.jpg" },
        { t: "img", src: "assets/img/nando-viana-03.jpg" }, { t: "img", src: "assets/img/nando-viana-04.jpg" }
      ]
    },
    "noites-mal-dormidas": {
      titulo: "Noites Mal Dormidas", ano: "2025",
      papel: "Fotografia",
      tipo: "Livro de Giovanna Pezolato · retratos em estúdio",
      cover: { bg: "#4a3430" },
      resumo: "Retratos em estúdio para o livro de Giovanna Pezolato: capa, contracapa, foto da autora e abertura de capítulos.",
      texto: [
        "Convidado pela autora para fotografar o livro, ainda em fase de escrita. Após conversa sobre o tema, realizou retratos em estúdio para a capa, a contracapa, a foto da autora e a abertura de capítulos. Cerca de dez fotos foram incluídas na publicação."
      ],
      midia: []
    },
    "vestido-de-noiva": {
      titulo: "Vestido de Noiva", ano: "2024",
      papel: "Assistente de captação audiovisual",
      tipo: "Peça de teatro · Sesc Consolação · direção de Helena Ignez",
      cover: { src: "assets/img/vestido-capa.jpg", pos: "50% 25%" },
      texto: [
        "Pesquisa e curadoria de imagem e produção do material audiovisual das projeções do espetáculo, envolvendo fotografia, iluminação e composição de quadro."
      ],
      midia: [
        { t: "img", src: "assets/img/vestido-01.jpg" }, { t: "img", src: "assets/img/vestido-02.jpg" },
        { t: "img", src: "assets/img/vestido-03.jpg" }, { t: "img", src: "assets/img/vestido-04.jpg" },
        { t: "img", src: "assets/img/vestido-05.jpg" }
      ]
    },
    "eclipse": {
      titulo: "Eclipse", ano: "2024",
      papel: "Assistente de arte",
      tipo: "Longa-metragem de Djin Sganzerla · fevereiro de 2024",
      cover: { src: "assets/img/eclipse-capa.jpg", pos: "50% 40%" },
      preview: "assets/vid/prev/eclipse.mp4",
      texto: [
        "Assistente de arte, com apoio também à contrarregragem: produção de objetos, montagem e dressing de cenário e desprodução."
      ],
      midia: [
        { t: "img", src: "assets/img/eclipse-01.jpg" },
        { t: "video", src: "assets/vid/eclipse-1.mp4", cap: "Bastidores" },
        { t: "video", src: "assets/vid/eclipse-2.mp4" }, { t: "video", src: "assets/vid/eclipse-3.mp4" }
      ]
    }
  },
  sobre: {
    foto: "assets/img/rafael.jpg",
    bio: "Desenvolve projetos da ideia à gravação e resolve os problemas de produção que surgem no caminho. Formado em Cinema e Audiovisual, é fundador do coletivo Pináculo Filmes e proprietário da produtora Bola Amarela Filmes.",
    blocos: [
      { titulo: "Formação", itens: [
        "Cinema e Audiovisual, Universidade São Judas Tadeu, 2020 a 2023",
        "Produção Executiva, Polo do Velho Oeste, 2024",
        "Assistência de Direção, Academia Internacional de Cinema, 2021"
      ]},
      { titulo: "Ferramentas", itens: [
        "Premiere Pro, DaVinci Resolve, Illustrator",
        "Final Draft, Celtx",
        "Excel, Google Workspace, Office, Espheras/Profilme"
      ]},
      { titulo: "Idiomas", itens: ["Inglês fluente"] }
    ]
  }
};
