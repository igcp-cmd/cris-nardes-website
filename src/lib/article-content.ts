export type ArticleContent = {
  description: string;
  summary: string[];
  paragraphs: string[];
  quote: string;
  quoteAuthor: string;
  caption: string;
  publishedAt: string;
};

const sharedCaption = "Imagem de divulgação da campanha de Cris Nardes.";

export const ARTICLE_CONTENT: Record<string, ArticleContent> = {
  "desafios-de-brasilia-na-seguranca-publica": {
    description: "A segurança pública exige planejamento, integração entre instituições e políticas que previnam a violência antes que ela aconteça.",
    summary: [
      "Brasília enfrenta desafios que pedem ações coordenadas de segurança e prevenção.",
      "A discussão combina inteligência, presença do Estado e proteção para as comunidades.",
      "Cris Nardes defende gestão pública com metas, transparência e acompanhamento de resultados.",
    ],
    paragraphs: [
      "Os desafios da segurança pública no Distrito Federal passam por uma atuação integrada entre as forças de segurança, os serviços sociais e a administração pública. Para Cris Nardes, o debate precisa sair das respostas improvisadas e avançar para um planejamento permanente.",
      "A prevenção começa com informação de qualidade, iluminação, urbanismo e políticas voltadas para crianças, jovens e famílias. Ao mesmo tempo, as forças que atuam na proteção da população precisam de estrutura, tecnologia e valorização profissional.",
      "Uma gestão responsável também mede os resultados das políticas adotadas. Indicadores claros permitem identificar onde os recursos funcionam melhor e corrigir rapidamente o que não entrega segurança para os moradores.",
      "A proposta é construir uma agenda que una prevenção, inteligência e respeito aos direitos, com transparência para que a população acompanhe cada etapa.",
    ],
    quote: "Segurança pública se faz com planejamento, integração e presença responsável do Estado.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "18/06/2026 09h10",
  },
  "governanca-e-seguranca-publica-no-df": {
    description: "Especialistas discutem como governança, controle e transparência podem melhorar as decisões públicas no Distrito Federal.",
    summary: [
      "Governança fortalece a qualidade das decisões e a prevenção de falhas.",
      "Controles públicos precisam trabalhar de forma integrada e acessível.",
      "A participação da sociedade ajuda a acompanhar prioridades e resultados.",
    ],
    paragraphs: [
      "A governança pública ganhou espaço no debate sobre segurança porque boas políticas dependem de objetivos claros, responsabilidades definidas e acompanhamento contínuo. No Distrito Federal, esse modelo pode aproximar planejamento e execução.",
      "O controle não deve ser visto apenas como uma etapa burocrática. Ele ajuda a antecipar riscos, proteger recursos e garantir que programas públicos cheguem a quem precisa.",
      "Cris Nardes defende que informações sobre metas, contratos e resultados sejam apresentadas em linguagem simples. Quanto mais compreensível for a prestação de contas, maior será a capacidade de fiscalização da sociedade.",
      "A combinação entre especialistas, servidores e cidadãos cria condições para uma gestão mais transparente, eficiente e preparada para corrigir seus próprios caminhos.",
    ],
    quote: "Governança é transformar boas intenções em decisões acompanhadas e resultados verificáveis.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "17/06/2026 14h30",
  },
  "cris-nardes-propoe-transparencia-combate-a-corrupcao-e-desenvolvimento-economico": {
    description: "Proposta reúne transparência, combate à corrupção e desenvolvimento econômico como pilares para o futuro do Distrito Federal.",
    summary: [
      "Transparência é apresentada como ferramenta de prevenção e participação.",
      "O combate à corrupção deve ser acompanhado de controles que funcionem na prática.",
      "Desenvolvimento econômico depende de segurança institucional e planejamento.",
    ],
    paragraphs: [
      "Cris Nardes apresenta uma agenda que conecta integridade pública e desenvolvimento. A ideia é fortalecer os mecanismos de transparência para que decisões, contratos e resultados possam ser acompanhados pela população.",
      "Combater a corrupção também significa reduzir oportunidades para desvios antes que eles ocorram. Para isso, a administração precisa de processos bem desenhados, dados abertos e servidores com condições de realizar o trabalho de controle.",
      "Com regras mais claras e previsíveis, o Distrito Federal pode criar um ambiente melhor para empreendedores, trabalhadores e empresas. Desenvolvimento econômico não se sustenta quando a gestão pública perde credibilidade.",
      "A proposta defende uma visão de longo prazo, com responsabilidade no uso dos recursos e prioridade para políticas que melhorem a vida nas cidades do DF e do Entorno.",
    ],
    quote: "Transparência e desenvolvimento caminham juntos quando a gestão pública entrega confiança.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "16/06/2026 11h20",
  },
  "cris-nardes-celebra-os-33-anos-de-sao-sebastiao": {
    description: "Ao celebrar a história de São Sebastião, Cris Nardes destaca o potencial da região e a importância de planejar seu crescimento.",
    summary: [
      "São Sebastião tem uma trajetória marcada por trabalho, identidade e participação comunitária.",
      "O crescimento da região precisa vir acompanhado de infraestrutura e serviços.",
      "Planejamento regional pode ampliar oportunidades para moradores e empreendedores.",
    ],
    paragraphs: [
      "São Sebastião reúne uma comunidade com forte identidade e uma história construída por muitas gerações. A celebração dos 33 anos reforça a importância de reconhecer essa trajetória e ouvir quem vive diariamente na região.",
      "O potencial de crescimento aparece em iniciativas locais, no comércio e na capacidade de mobilização dos moradores. Para que esse potencial se transforme em oportunidades, é necessário planejar mobilidade, saúde, educação e infraestrutura.",
      "Cris Nardes defende que as cidades do Distrito Federal sejam consideradas nas decisões de governo, com prioridades definidas a partir de dados e diálogo com a população.",
      "Valorizar São Sebastião é olhar para o futuro sem esquecer as pessoas que construíram a região e que devem participar das escolhas sobre seu desenvolvimento.",
    ],
    quote: "O futuro de São Sebastião precisa ser planejado com quem conhece e vive a cidade.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "15/06/2026 16h45",
  },
  "proposta-de-uma-lava-jato-brasiliense": {
    description: "A proposta de uma força-tarefa de integridade no DF reacende o debate sobre prevenção, investigação e responsabilização.",
    summary: [
      "A iniciativa busca reforçar o combate a desvios na administração distrital.",
      "Prevenção e investigação precisam estar conectadas a controles permanentes.",
      "A proposta prevê atuação institucional, com respeito ao devido processo.",
    ],
    paragraphs: [
      "A proposta de uma “Lava Jato brasiliense” apresentada por Cris Nardes parte da necessidade de fortalecer a prevenção e a apuração de irregularidades no Distrito Federal. O objetivo é ampliar a capacidade de identificar riscos e acompanhar recursos públicos.",
      "Uma estrutura eficiente precisa reunir órgãos de controle, informação qualificada e procedimentos que evitem sobreposição de esforços. A investigação deve ser técnica, independente e sempre respeitar as garantias previstas em lei.",
      "Além de apurar casos concretos, a iniciativa pretende criar uma cultura de integridade. Processos mais transparentes e mecanismos de alerta podem impedir que problemas se repitam.",
      "Para Cris Nardes, responsabilização e prevenção são partes da mesma agenda: proteger o dinheiro público e recuperar a confiança da sociedade.",
    ],
    quote: "O DF precisa de controle forte, prevenção e responsabilização para proteger cada recurso público.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "14/06/2026 10h05",
  },
  "cnj-e-alvo-de-critica-por-discutir-penduricalhos-sem-fiscalizacao-externa": {
    description: "O debate sobre benefícios e remunerações no Judiciário evidencia a importância de fiscalização externa e transparência.",
    summary: [
      "Decisões sobre remuneração devem ser públicas e justificadas.",
      "A fiscalização externa ajuda a reduzir conflitos e assimetrias de informação.",
      "Transparência fortalece a confiança nas instituições.",
    ],
    paragraphs: [
      "A discussão sobre benefícios e verbas adicionais no Conselho Nacional de Justiça mostra como o controle institucional é importante para a credibilidade do serviço público. Questões que impactam o orçamento precisam ser avaliadas com publicidade e critérios claros.",
      "A fiscalização externa não substitui a autonomia dos órgãos, mas cria uma camada necessária de prestação de contas. Ela permite que a sociedade compreenda as decisões e acompanhe seus efeitos.",
      "Cris Nardes defende que regras de remuneração e vantagens sejam divulgadas em formatos acessíveis, com memória de cálculo e justificativa para cada mudança.",
      "O debate sobre integridade precisa alcançar todas as estruturas públicas. Transparência não é obstáculo ao funcionamento das instituições; é uma condição para que elas sejam respeitadas.",
    ],
    quote: "Autonomia institucional precisa caminhar ao lado de transparência e responsabilidade.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "13/06/2026 13h15",
  },
  "cnj-e-supersalarios-conflito-de-interesse": {
    description: "O caso dos supersalários reforça a necessidade de prevenir conflitos de interesse e aprimorar os mecanismos de controle.",
    summary: [
      "Conflitos de interesse precisam ser declarados e tratados com regras objetivas.",
      "Órgãos de controle devem publicar dados compreensíveis sobre remunerações.",
      "A governança deve proteger o interesse público nas decisões administrativas.",
    ],
    paragraphs: [
      "O debate sobre supersalários e conflitos de interesse mostra que integridade pública depende de regras antes, durante e depois de cada decisão. A sociedade precisa saber quem participa dos processos e quais critérios são utilizados.",
      "Dados abertos, declarações de impedimento e instâncias independentes de revisão ajudam a reduzir riscos. Esses mecanismos protegem tanto o cidadão quanto o servidor que atua de forma correta.",
      "Para Cris Nardes, a governança deve impedir que interesses particulares influenciem decisões sobre recursos e remunerações públicas.",
      "A melhoria dos controles exige tecnologia, treinamento e uma cultura institucional que trate transparência como rotina, não como resposta a crises.",
    ],
    quote: "Integridade começa quando o interesse público é colocado acima de qualquer conveniência.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "12/06/2026 15h40",
  },
  "senado-analisa-projeto-que-aprimora-e-moderniza-a-gestao-publica": {
    description: "Projeto em análise no Senado propõe modernizar a gestão pública e melhorar a qualidade das políticas entregues à população.",
    summary: [
      "Modernização deve simplificar processos sem reduzir controles.",
      "Metas e indicadores aproximam planejamento e execução.",
      "A inovação pública precisa preservar transparência e responsabilidade.",
    ],
    paragraphs: [
      "A modernização da gestão pública passa por processos mais simples, dados confiáveis e servidores preparados para tomar decisões. O projeto analisado pelo Senado recoloca esse tema no centro do debate institucional.",
      "Digitalizar serviços é importante, mas a transformação precisa vir acompanhada de segurança da informação e acesso para quem ainda enfrenta barreiras tecnológicas.",
      "Cris Nardes avalia que metas claras e avaliação de resultados ajudam a identificar o que funciona. O cidadão deve conseguir acompanhar não apenas quanto foi gasto, mas o que foi entregue.",
      "Uma administração moderna é aquela que combina inovação com controle, eficiência com equidade e velocidade com responsabilidade.",
    ],
    quote: "Modernizar é fazer o Estado funcionar melhor sem abrir mão da transparência.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "11/06/2026 09h50",
  },
  "cris-nardes-avalia-projeto-de-governanca-no-senado": {
    description: "Cris Nardes avalia que a governança pública pode fortalecer o planejamento e a responsabilidade nas decisões do Estado.",
    summary: [
      "Governança organiza responsabilidades e melhora a tomada de decisão.",
      "Planejamento de longo prazo reduz desperdícios e descontinuidade.",
      "Controles devem ser usados para prevenir problemas, não apenas puni-los.",
    ],
    paragraphs: [
      "A análise sobre o projeto de governança no Senado destaca a importância de criar uma linguagem comum para planejamento, riscos e resultados. Esses elementos ajudam diferentes áreas do governo a trabalharem na mesma direção.",
      "Uma boa política pública precisa sobreviver às mudanças de gestão e manter objetivos que possam ser avaliados. Para isso, é necessário registrar decisões, responsabilidades e indicadores.",
      "Cris Nardes defende que órgãos públicos adotem rotinas de avaliação e gestão de riscos. O controle feito desde o início reduz custos e evita que a sociedade só descubra falhas quando o dano já aconteceu.",
      "A governança torna a administração mais previsível, transparente e capaz de prestar contas sobre suas escolhas.",
    ],
    quote: "Planejar, avaliar e prestar contas são deveres permanentes de qualquer gestão.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "10/06/2026 17h05",
  },
  "senado-analisa-politica-de-governanca-publica": {
    description: "A criação de uma política nacional de governança pode estabelecer padrões mais consistentes para a administração pública.",
    summary: [
      "Uma política nacional pode aproximar práticas de diferentes órgãos.",
      "Gestão de riscos e integridade devem fazer parte do planejamento.",
      "Padrões comuns facilitam avaliação, controle e melhoria dos serviços.",
    ],
    paragraphs: [
      "A discussão sobre uma política de governança da administração pública federal trata de como transformar princípios de integridade, planejamento e controle em práticas permanentes.",
      "Padrões comuns ajudam órgãos com estruturas diferentes a definir responsabilidades e acompanhar riscos. Isso também facilita a cooperação e a comparação de resultados.",
      "Na avaliação de Cris Nardes, governança não deve ser um conjunto de documentos formais. Ela precisa orientar decisões concretas, desde a definição de prioridades até a entrega de serviços.",
      "O debate é uma oportunidade para consolidar uma administração mais organizada, transparente e focada no cidadão.",
    ],
    quote: "Governança precisa sair do papel e orientar cada decisão que afeta a população.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "09/06/2026 12h25",
  },
  "cristiane-nardes-df-precisa-de-uma-lava-jato": {
    description: "A defesa de uma agenda de integridade para o Distrito Federal ganha força com a proposta de uma estrutura permanente de investigação e prevenção.",
    summary: [
      "A proposta busca enfrentar desvios com prevenção e apuração técnica.",
      "Controles precisam agir antes que irregularidades causem prejuízo.",
      "Responsabilização deve seguir critérios legais e transparência.",
    ],
    paragraphs: [
      "A avaliação de Cristiane Nardes sobre a necessidade de uma “Lava Jato” no Distrito Federal reforça uma preocupação central da campanha: criar mecanismos capazes de prevenir e apurar desvios com independência.",
      "Uma estrutura de integridade deve trabalhar com informações, análise de riscos e cooperação entre instituições. A prioridade é proteger recursos públicos e impedir que falhas de controle se tornem práticas permanentes.",
      "A proposta não substitui as instituições existentes. Ela busca melhorar a coordenação, evitar lacunas e dar mais clareza à responsabilização quando houver irregularidades comprovadas.",
      "O combate à corrupção é apresentado como uma política de Estado, com continuidade, transparência e respeito às regras.",
    ],
    quote: "O cidadão merece uma administração em que o controle funcione antes, e não apenas depois do problema.",
    quoteAuthor: "Cristiane Nardes",
    caption: sharedCaption,
    publishedAt: "08/06/2026 10h40",
  },
  "filha-de-ministro-do-tcu-mira-camara": {
    description: "A trajetória de Cris Nardes e sua proposta de fortalecer a integridade pública entram no debate sobre a Câmara Legislativa.",
    summary: [
      "A candidatura apresenta a experiência de controle como parte da agenda pública.",
      "A proposta prioriza transparência, governança e combate à corrupção.",
      "O trabalho legislativo deve acompanhar a execução das políticas.",
    ],
    paragraphs: [
      "A entrada de Cris Nardes na disputa distrital amplia o debate sobre o papel da Câmara Legislativa na fiscalização e no aperfeiçoamento das políticas públicas do DF.",
      "Sua agenda combina a experiência com controle e governança com propostas voltadas para a vida cotidiana das cidades. A ideia é aproximar o debate técnico das necessidades concretas da população.",
      "Entre as prioridades estão o acompanhamento de contratos, a avaliação de resultados e o fortalecimento dos canais de participação social.",
      "Para Cris Nardes, um mandato precisa transformar fiscalização em melhorias reais e manter diálogo constante com os moradores.",
    ],
    quote: "A Câmara precisa fiscalizar, propor e acompanhar o resultado de cada política pública.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "07/06/2026 16h10",
  },
  "cris-nardes-lei-da-governanca-publica": {
    description: "Cris Nardes defende a aprovação de uma lei de governança pública para tornar o planejamento e o controle mais efetivos.",
    summary: [
      "A lei pode consolidar práticas de planejamento e gestão de riscos.",
      "Regras claras ajudam a proteger recursos e melhorar serviços.",
      "A proposta valoriza avaliação, transparência e responsabilidade.",
    ],
    paragraphs: [
      "A aprovação de uma lei de governança pública é apresentada por Cris Nardes como um passo para consolidar práticas que muitas vezes ficam dependentes da vontade de cada administração.",
      "Com regras claras, órgãos podem organizar prioridades, identificar riscos e acompanhar resultados de maneira mais uniforme. Isso reduz improvisos e melhora a continuidade das políticas.",
      "A proposta também fortalece a prestação de contas. Informações sobre metas e entregas devem estar disponíveis para os órgãos de controle e para a sociedade.",
      "O objetivo é fazer com que governança seja uma ferramenta cotidiana de eficiência e integridade, e não apenas uma exigência formal.",
    ],
    quote: "Uma lei de governança ajuda o Estado a planejar melhor e a responder pelos resultados.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "06/06/2026 11h35",
  },
  "augusto-nardes-fortalece-nome-de-cris-nardes": {
    description: "A permanência de Augusto Nardes no TCU repercute no cenário político e acompanha o lançamento da candidatura de Cris Nardes.",
    summary: [
      "A experiência em controle público influencia o debate sobre a candidatura.",
      "Cris Nardes apresenta uma agenda própria para o Distrito Federal.",
      "Governança e integridade aparecem como eixos centrais da proposta.",
    ],
    paragraphs: [
      "A permanência de Augusto Nardes no Tribunal de Contas da União é apontada como parte do contexto que envolve a candidatura de Cris Nardes. O cenário também chama atenção para a experiência acumulada em controle público.",
      "Cris Nardes afirma que sua campanha tem identidade própria e prioridades voltadas ao Distrito Federal. Entre elas estão transparência, melhoria da gestão e fiscalização dos recursos.",
      "A proposta é levar conhecimento técnico para uma atuação próxima das pessoas, com linguagem simples e disposição para ouvir as diferentes regiões do DF.",
      "O debate eleitoral coloca em pauta como a experiência institucional pode contribuir para políticas mais eficientes e responsáveis.",
    ],
    quote: "Experiência só faz sentido quando se transforma em serviço público melhor para as pessoas.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "05/06/2026 14h20",
  },
  "filha-de-ministro-do-tcu-se-candidata-a-distrital": {
    description: "Cris Nardes apresenta sua candidatura a deputada distrital com foco em fiscalização, governança e resultados para as cidades.",
    summary: [
      "A candidatura coloca a experiência em controle a serviço do DF.",
      "A campanha defende fiscalização próxima e comunicação transparente.",
      "As propostas partem dos desafios concretos das regiões administrativas.",
    ],
    paragraphs: [
      "Cris Nardes anunciou sua candidatura a deputada distrital com a proposta de aproximar fiscalização, planejamento e vida real. A campanha parte da experiência com governança para discutir soluções para o Distrito Federal.",
      "O mandato defendido por Cris Nardes deve acompanhar de perto a execução de contratos e políticas, cobrando prazos, qualidade e resultados. A fiscalização é apresentada como instrumento para melhorar serviços.",
      "A candidata também destaca a importância de ouvir as regiões administrativas, que conhecem os problemas de mobilidade, saúde, educação e infraestrutura.",
      "A proposta combina rigor no controle com presença nas comunidades e transparência nas decisões.",
    ],
    quote: "Fiscalizar é cuidar para que o recurso público vire serviço e oportunidade.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "04/06/2026 09h30",
  },
  "ministro-do-tcu-lanca-a-filha": {
    description: "O lançamento da candidatura de Cris Nardes amplia a discussão sobre renovação, experiência e prioridades para o Distrito Federal.",
    summary: [
      "A candidatura combina renovação política e experiência em controle.",
      "A agenda prioriza integridade, eficiência e desenvolvimento regional.",
      "O debate destaca o papel da Câmara na fiscalização do Executivo.",
    ],
    paragraphs: [
      "O anúncio da candidatura de Cris Nardes chama atenção para a busca por novos nomes no cenário distrital. A proposta apresentada combina renovação política com experiência em temas de controle e governança.",
      "Entre os eixos da campanha estão o combate à corrupção, a melhoria da gestão e o desenvolvimento das regiões administrativas. O foco é transformar fiscalização em decisões que produzam resultados.",
      "Cris Nardes defende uma atuação parlamentar presente, com acompanhamento de políticas e diálogo com a população. A Câmara, na sua visão, deve ser um espaço de debate e controle efetivo.",
      "A candidatura abre uma discussão sobre como preparar o DF para crescer com planejamento, integridade e responsabilidade.",
    ],
    quote: "Renovar é trazer novas ideias e assumir responsabilidade pelos resultados.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "03/06/2026 18h00",
  },
  "damares-alves-e-cristiane-nardes-defendem-lava-jato": {
    description: "Damares Alves e Cris Nardes defendem uma agenda de combate à corrupção e fortalecimento dos controles no Distrito Federal.",
    summary: [
      "A proposta reúne apoio político em torno da integridade pública.",
      "Prevenção, investigação e responsabilização devem atuar juntas.",
      "O objetivo é recuperar confiança e proteger o orçamento do DF.",
    ],
    paragraphs: [
      "A defesa de uma “Lava Jato do DF” reúne Damares Alves e Cris Nardes em torno da ideia de fortalecer o combate à corrupção e os mecanismos de controle na administração distrital.",
      "A proposta busca combinar investigação técnica com prevenção. Processos de contratação, execução de obras e prestação de serviços devem ser acompanhados para reduzir riscos e garantir entregas.",
      "Cris Nardes afirma que o enfrentamento de irregularidades precisa respeitar as instituições e o devido processo, mas não pode ser adiado quando houver indícios consistentes.",
      "A agenda apresentada pretende colocar integridade, transparência e responsabilização no centro das decisões públicas.",
    ],
    quote: "O DF precisa unir coragem para investigar e responsabilidade para prevenir novos desvios.",
    quoteAuthor: "Cris Nardes",
    caption: sharedCaption,
    publishedAt: "02/06/2026 13h40",
  },
};