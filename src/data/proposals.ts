export type Proposal = {
  number: number;
  title: string;
  paragraphs: string[];
};

export type ProposalAxis = {
  id: string;
  number: number;
  title: string;
  proposals: Proposal[];
};

const proposalCatalog: ProposalAxis[] = [
  {
    id: "combate-corrupcao",
    number: 1,
    title: "Combate à Corrupção e Governança",
    proposals: [
      {
        number: 1,
        title: "Lei da Governança Pública",
        paragraphs: [
          "Em 2019 eu elaborei o decreto que criou a política de governança pública e integridade do Governo do DF. De lá para cá, a política andou: o Governo avalia a maturidade dos órgãos, e as ouvidorias publicam os seus números. Mas cada informação sai num lugar diferente, e o morador não consegue juntar as peças.",
          "Apresentarei um projeto de lei que obriga cada órgão do DF a publicar, todo ano, um relatório único, em linguagem que qualquer pessoa entenda, com o planejamento em vigor, os resultados alcançados, as reclamações recebidas pela ouvidoria em números e a situação das recomendações dos órgãos de controle que já sejam públicas. Tudo num lugar só, para quem quiser conferir."
        ],
      },
      {
        number: 2,
        title: "Lei do denunciante de boa-fé",
        paragraphs: [
          "Quem denuncia desvio de dinheiro público já é protegido por lei federal, e essa mesma lei autoriza o DF a pagar a quem denunciou uma recompensa de até cinco por cento do valor recuperado. O DF ainda não usa essa autorização.",
          "Apresentarei um projeto de lei que põe essa recompensa em prática: até 5% do valor efetivamente recuperado, paga só depois que o dinheiro voltar aos cofres públicos. O projeto também fixa prazo para a denúncia ser analisada, obriga a informar o que foi apurado e define critérios objetivos para a recompensa: se a informação era nova, se foi útil e se levou de fato à recuperação do dinheiro."
        ],
      },
      {
        number: 3,
        title: "Quem roubou, devolve",
        paragraphs: [
          "Quando o dinheiro público é usado de forma irregular, o órgão de controle calcula quanto o responsável tem de devolver e aplica multa, e esses valores são publicados. Quanto desse dinheiro volta de fato para os cofres é outra conta, que passa por outros órgãos e não aparece junto.",
          "A primeira coisa que farei é pedir os dois números, cada órgão respondendo pelo que é dele: quanto foi mandado devolver, quanto foi cobrado e quanto de fato voltou. E apresentarei um projeto de lei que obriga a publicar, todo ano, essa conta completa, do valor mandado devolver até o que entrou no caixa, para se saber se o dinheiro recuperado cresce ou encolhe."
        ],
      },
      {
        number: 4,
        title: "Controle antes de assinar o contrato",
        paragraphs: [
          "Contrato com problema, como preço acima do mercado ou empresa sem estrutura, é mais fácil de corrigir antes da assinatura do que depois do pagamento. E, quando o Governo compra um sistema para marcar consulta ou liberar benefício, a regra de quem tem direito acaba decidida dentro do programa, sem que o morador possa ver.",
          "Apresentarei um projeto de lei que obriga a Controladoria do DF a cruzar os dados de cada licitação com sinais de alerta antes da assinatura. O órgão que compra terá de responder cada alerta por escrito, e o alerta sozinho não suspende a compra nem vira acusação. O mesmo projeto só permite licitar sistema usado pelo cidadão depois que o órgão publicar as regras que ele vai aplicar e os testes que a empresa terá de cumprir. E, a cada seis meses, sai o balanço dos alertas e do que foi corrigido."
        ],
      },
      {
        number: 5,
        title: "Obra que acerta de primeira",
        paragraphs: [
          "Quando a licitação de uma obra sai com defeito, o órgão de controle manda corrigir no meio do caminho, e às vezes tudo recomeça. E, quando vence quem oferece um preço que não se sustenta, a obra para depois. Quem espera é a população.",
          "Apresentarei um projeto de lei que obriga o DF a licitar obra grande só com o projeto completo e aprovado, a escolher o projeto e a fiscalização de obra pela qualidade técnica junto com o preço, e a treinar as equipes que preparam essas compras. O mesmo projeto manda publicar, para cada obra atrasada, parada ou refeita, o motivo e o que foi feito para corrigir. Assim a obra sai certa na primeira vez."
        ],
      }
    ]
  },
  {
    id: "familia",
    number: 2,
    title: "Família e Proteção",
    proposals: [
      {
        number: 6,
        title: "Lei da Mãe Solo do DF",
        paragraphs: [
          "No DF, um em cada seis domicílios é de mãe com filhos e sem cônjuge, 212 mil casas, segundo a pesquisa do próprio Governo. Para ela, estudar depende de ter com quem deixar o filho e de se manter.",
          "Apresentarei um projeto de lei que cria uma bolsa mensal para a mãe solo de baixa renda inscrita no Cadastro Único e matriculada em faculdade ou curso técnico, com valor definido a cada orçamento. O mesmo projeto paga a creche nas horas de aula e de estudo e o transporte da mãe e do filho, põe a mãe solo à frente, em caso de empate, nas filas de renda, comida e creche, e aceita a certidão de nascimento do filho como prova em qualquer órgão. Vale também para o pai que cria o filho sozinho.",
          "E exige que o Governo publique, todo ano, quantas mães solo cada programa atendeu."
        ],
      },
      {
        number: 7,
        title: "Cartão Creche garantido em lei",
        paragraphs: [
          "O Cartão Creche paga a creche particular credenciada para a criança que não conseguiu vaga na rede pública do DF. A Secretaria de Educação já mostra a classificação e um painel de espera, mas essa garantia depende de portaria, que muda quando o Governo quiser, e a família continua sem saber de qual fila é a posição que está vendo.",
          "Apresentarei um projeto de lei que põe em lei o critério, a consulta e a fila de referência. Pelo projeto, a criança que cumpre os requisitos e chega à sua vez recebe o cartão, e o Governo passa a publicar, por região, quantas ficaram de fora e por quê: falta de vaga, limite de dinheiro ou documento pendente. O projeto também manda mostrar em separado a fila das crianças da área rural."
        ],
      },
      {
        number: 8,
        title: "Pensão Garantida",
        paragraphs: [
          "Quando a pensão reconhecida na Justiça não é paga, quem fica sem comida, sem material escolar e sem remédio é a criança. A mãe corre atrás, o processo anda devagar, e a conta do mês não espera.",
          "Apresentarei um projeto de lei que cria a Pensão Garantida: um auxílio mensal do DF para a criança de família de baixa renda inscrita no Cadastro Único cuja pensão esteja atrasada, com valor fixado a cada orçamento e pago enquanto durar o atraso. A cobrança de quem deve continua na Justiça, e o auxílio para quando a pensão volta a ser paga."
        ],
      },
      {
        number: 9,
        title: "Da suspeita ao laudo, sem espera e sem laudo repetido",
        paragraphs: [
          "O pediatra levanta a suspeita, e começa uma espera que não se mede: primeiro a fila da avaliação, depois a do laudo, depois a de cada terapia. E, com o laudo na mão, a família ainda ouve no balcão que ele está velho, embora a lei do DF diga que o laudo de autismo e o de deficiência permanente não vencem.",
          "Apresentarei um projeto de lei que fixa prazo para a avaliação e para o laudo e põe a fila das terapias no painel que já existe, com a posição de cada um e os números por região. O mesmo projeto proíbe exigir laudo novo de condição permanente já atestada, obriga quem pedir documento a mais a dizer por escrito qual norma o exige e faz a carteira que o DF emite para a pessoa com autismo valer como prova dessa condição nos serviços do DF."
        ],
      },
      {
        number: 12,
        title: "Casa em ordem e trabalho em casa para a mãe atípica",
        paragraphs: [
          "A mãe que cuida de um filho autista, ou com outra condição que pede atenção o dia inteiro, quase nunca consegue trabalhar fora. E muitas vezes a casa onde ela cuida desse filho tem goteira, fiação exposta ou um cômodo a menos.",
          "Apresentarei um projeto de lei que dá à mãe atípica de baixa renda prioridade na reforma gratuita de casa feita pela Codhab e manda publicar a fila por região, para que ela saiba onde está. Proporei também cursos voltados ao trabalho feito em casa, com cuidado para a criança atípica, de qualquer idade, no mesmo lugar e no mesmo horário do curso. E destinarei emendas ao orçamento para a reforma das casas e para o cuidado das crianças."
        ],
      },
      {
        number: 13,
        title: "Proteção à mulher antes da primeira denúncia",
        paragraphs: [
          "A maioria das mulheres mortas em feminicídio no DF não tinha registro de ocorrência contra o mesmo agressor. Quase toda a nossa política protege quem já denunciou: a medida protetiva, o abrigo, o botão do pânico. Quem não chegou ao balcão fica de fora, e quem percebe primeiro costuma ser o vizinho, o porteiro, o motorista.",
          "Proporei ao Governo do DF uma rede de proteção que treine essas pessoas para reconhecer o sinal e acionar socorro, e destinarei emenda para bancá-la.",
          "Duas leis daqui já mandam juntar os registros da segurança, da saúde, da assistência e da justiça e examinar cada morte, para ver se algum serviço já tinha atendido aquela mulher. Falta conhecer o resultado: vou pedir esses relatórios e proporei que o Governo os publique num endereço aberto e diga quem responde pela entrega em cada órgão."
        ],
      },
      {
        number: 14,
        title: "Acolhimento da menina mãe e prevenção",
        paragraphs: [
          "No DF, meninas de até 14 anos ainda se tornam mães. Muitas vezes são meninas pobres, sem apoio da família e sem o pai do bebê por perto. E toda gravidez nessa idade é sinal de violência, que precisa ser investigada.",
          "Apresentarei um projeto de lei que cria uma política de acolhimento para essas meninas e seus bebês: pré-natal e acompanhamento depois do parto com prioridade, apoio psicológico e social, vaga em creche para o bebê, para que a mãe continue estudando, e aviso imediato à rede de proteção em cada caso. O mesmo projeto junta escola, posto de saúde, assistência social e as igrejas e entidades que queiram ajudar numa rede de prevenção, para identificar cedo a menina em risco."
        ],
      },
      {
        number: 15,
        title: "Cadastro Único para quem ainda está de fora",
        paragraphs: [
          "Sem o Cadastro Único, a família de baixa renda não consegue o Bolsa Família nem o DF Social, o auxílio de renda do DF. Quem não sabe onde se inscrever, ou não consegue vaga, fica de fora. O DF já tem regra que manda procurar essas famílias e encaminhá-las ao CRAS, mas a família nem sempre sai com o atendimento marcado.",
          "Apresentarei um projeto de lei que cria um programa para inscrever no Cadastro Único as famílias de baixa renda que ainda estão fora dele, com equipes indo às casas e às comunidades, e que manda publicar, por região, quantas famílias entraram no cadastro por esse caminho. Proporei também que quem for atendido num posto de saúde, numa escola ou no Na Hora sem inscrição saia de lá com o atendimento marcado, e que haja mutirão onde a espera for maior."
        ],
      },
      {
        number: 16,
        title: "Rede de parquinhos inclusivos",
        paragraphs: [
          "A lei do DF já manda instalar brinquedos adaptados em parques e praças. Mas a regra só vale quando chega à praça perto de casa. A criança com deficiência tem direito de brincar ali, com segurança e junto das outras crianças, em vez de olhar o parquinho de fora.",
          "Apresentarei um projeto de lei que cria a rede distrital de parquinhos inclusivos, com um plano para adaptar os parquinhos públicos que já existem e a regra de que todo parquinho novo já nasça acessível, com caminho e piso adequados, brinquedos para diferentes deficiências, sombra e manutenção. O mesmo projeto obriga o Governo a publicar um mapa com os parquinhos adaptados, o que cada um tem, quanto foi gasto e os reparos pendentes. E destinarei emendas para adaptar os parquinhos existentes e construir parquinhos inclusivos completos nas regiões administrativas."
        ],
      },
      {
        number: 17,
        title: "Proteger a criança começa por registrar",
        paragraphs: [
          "Todo profissional de saúde já tem, por lei, a obrigação de avisar quando suspeita de violência contra criança, e esse aviso entra num sistema de registro. Mas o número de avisos por hospital e por posto de saúde não chega ao público. Sem ele, ninguém sabe em que unidade os sinais de violência estão passando sem registro.",
          "Apresentarei um projeto de lei que obriga o DF a publicar, todo ano e por região, quantas notificações de violência contra criança cada unidade de saúde fez, sem identificar ninguém. Unidade grande que passar o ano sem nenhum registro terá de dizer por quê. E proporei treinamento para quem atende criança na saúde reconhecer os sinais de abuso, e destinarei emendas para equipar os conselhos tutelares."
        ],
      },
      {
        number: 18,
        title: "Criança desaparecida: alerta que chega à rua",
        paragraphs: [
          "Quando uma criança desaparece, o DF já dispara alerta pelas redes sociais, que avisa quem está num raio de até 160 quilômetros durante 24 horas. Desde 2023, foram 46 alertas no DF, quase metade dos do país, e uma criança foi localizada depois do alerta. O aviso chega a quem está nas redes, mas as vias do DF têm câmeras e radares que podem achar o carro.",
          "Proporei ao Governo do DF que as câmeras e os radares das vias distritais sejam acionados junto com cada alerta, para buscar o veículo nas primeiras horas. E proporei que a polícia publique, a cada ano, quantos alertas foram disparados, o que foi feito em cada caso e como ele terminou, sem identificar a criança."
        ],
      },
      {
        number: 19,
        title: "Aluguel social que conta a faculdade",
        paragraphs: [
          "A mulher que precisa sair de casa por causa da violência, com medida protetiva, pode receber no DF um aluguel social por seis meses. Para prorrogar por mais seis, ela tem de se inscrever em dois cursos de capacitação, qualificação profissional ou empreendedorismo. A regra não fala em faculdade nem em curso técnico, e a jovem que já estuda tem de fazer outros cursos além da faculdade.",
          "Apresentarei um projeto de lei que faz a matrícula em faculdade, curso técnico ou supletivo valer para a prorrogação do aluguel social, para que a mulher que recomeça a vida não precise escolher entre a moradia e o estudo."
        ],
      },
      {
        number: 78,
        title: "Contrato claro, cuidador qualificado, home care fiscalizado",
        paragraphs: [
          "O cuidador de idoso faz um trabalho especializado: acompanha medicação, maneja equipamento, percebe quando alguma coisa muda. Mesmo assim, é comum ser escalado para cozinhar, lavar roupa e limpar a casa, e receber uma diária pequena diante do que a empresa cobra da família. Quem contrata também costuma não saber o que pode e o que não pode exigir.",
          "Apresentarei um projeto de lei que fixa, em todo contrato de atenção domiciliar pago ou contratado pelo DF, o que é tarefa do cuidador e o que não é, com proibição expressa de desvio de função, canal de denúncia e publicação do que o poder público paga e do que a empresa tem de entregar. O mesmo projeto cria o cadastro voluntário do cuidador no DF, com qualificação gratuita e certificado, e orientação às famílias sobre contrato, escopo do serviço e onde reclamar. Fiscalizarei as empresas contratadas pelo DF, com pedidos de informação sobre valores e serviços entregues. E apoiarei a regulamentação federal da profissão de cuidador, hoje em discussão no Senado."
        ],
      }
    ]
  },
  {
    id: "saude",
    number: 3,
    title: "Saúde",
    proposals: [
      {
        number: 20,
        title: "Prazo para a fila da saúde",
        paragraphs: [
          "Você encontra o seu nome na fila da cirurgia e vê a sua posição, mas continua sem saber até quando vai esperar. O DF já publica quem está na fila e já obriga cada unidade de saúde a afixar na parede a escala de quem atende. Só que o cartaz sai da parede, e a família não tem como provar que naquele dia faltou pediatra.",
          "Apresentarei um projeto de lei que fixa uma meta de prazo para exame, consulta com especialista e cirurgia eletiva, contada do dia do pedido. Passada a meta, o tempo de espera passa a pesar na ordem de atendimento, sempre depois de quem corre risco maior, e o Governo publica quantas pessoas esperaram além dela. O mesmo projeto põe a escala de cada unidade na internet, num arquivo que dá para baixar e guardar."
        ],
      },
      {
        number: 21,
        title: "Voucher Saúde",
        paragraphs: [
          "No DF, a consulta com especialista, o exame e a cirurgia passam pela regulação, o setor da Saúde que organiza os pedidos e chama primeiro quem está mais grave. Essa ordem é correta e ninguém deve furá-la. O problema é a vaga: falta exame de imagem, como ressonância e tomografia, e há quem não consiga se tratar porque nem o diagnóstico sai.",
          "O Voucher Saúde é a garantia de que essa vaga vai existir. Apresentarei um projeto de lei que obriga o DF a ampliar, por contrato com clínicas e hospitais, as vagas de exame, consulta e cirurgia onde a espera for maior, começando pelos exames de imagem. Passada a data estimada que o próprio Governo publica para o seu caso, a regulação encaminha você para essa rede contratada, sempre pela ordem de gravidade. E fiscalizarei o cumprimento da classificação de risco, para que ninguém passe na frente de quem está pior."
        ],
      },
      {
        number: 22,
        title: "Fila que anda: protocolo único e histórico que acompanha o paciente",
        paragraphs: [
          "Hoje o paciente entrega o pedido no posto e perde o fio: não sabe em que etapa está, quanto falta nem para onde foi encaminhado. Quando a vaga sai, às vezes ninguém o encontra, porque o telefone mudou, e a vaga se perde. E cada serviço guarda um pedaço da história: o posto, a UPA e o hospital parceiro não enxergam o que o outro já fez, então o exame é repetido e o tempo se perde de novo.",
          "Apresentarei um projeto de lei que dá a cada pedido de consulta, exame, cirurgia ou leito um protocolo único, que a pessoa acompanha pela internet e pelo telefone, com a etapa, a data estimada e o tempo já esperado. O mesmo projeto manda revisar as filas periodicamente, confirmando com o paciente se ele ainda precisa do atendimento, proíbe tirar alguém da fila sem tentativas de contato comprovadas e garante a volta à mesma posição quando a falha for do serviço. Obriga ainda a publicar um painel com fila, tempo de espera e leitos ocupados, e permite que apenas quem cuida do paciente veja o histórico dele, com registro de cada acesso e proteção dos dados."
        ],
      },
      {
        number: 23,
        title: "Acolhimento em saúde mental em cada região",
        paragraphs: [
          "O DF tem dezoito centros de atenção psicossocial, os CAPS, onde o SUS cuida da saúde mental. Quatro deles não cumprem o padrão do Ministério da Saúde e ficam sem o dinheiro federal. E há regiões administrativas sem nenhum centro.",
          "Proporei ao Governo do DF um centro de acolhimento psicológico em cada região administrativa, ligado aos postos de saúde, com psicólogo, orientação às famílias e encaminhamento ao CAPS quando for preciso. Destinarei emendas ao orçamento para estrutura e equipe.",
          "Proporei também que os quatro centros sejam adequados para receber o dinheiro federal, e que as escolas públicas tenham psicólogo e assistente social, com caminho rápido até o posto de saúde e o CAPS infantojuvenil. E pedirei ao Governo o tempo de espera pelo primeiro atendimento, região por região."
        ],
      },
      {
        number: 24,
        title: "Volta ao trabalho com cuidado para o servidor",
        paragraphs: [
          "O servidor que volta de uma licença por depressão ou esgotamento muitas vezes cai de novo no mesmo setor, com as mesmas metas e a mesma pressão que o adoeceram. Sem uma volta cuidadosa, ele pode adoecer de novo, e o serviço público perde quem já tinha experiência.",
          "Apresentarei um projeto de lei que cria o retorno progressivo para o servidor do DF afastado por saúde mental: jornada reduzida ou trabalho a distância por um período, sem cobrança imediata de metas, e mudança de setor quando a equipe de saúde entender que o ambiente contribuiu para a doença. Proporei também que a área de saúde do servidor passe a acompanhar essa volta, e não só a conceder e encerrar licenças."
        ],
      },
      {
        number: 25,
        title: "Atendimento itinerante com calendário",
        paragraphs: [
          "O DF já leva serviços até as cidades: carretas de saúde, consultórios odontológicos sobre rodas e um programa itinerante com documento, cadastro social e delegacia móvel. Mas o morador não sabe com antecedência quando o atendimento vai chegar à cidade dele, e quem sai da carreta precisando de tratamento começa outra espera, sem data.",
          "Apresentarei um projeto de lei que obriga todo atendimento itinerante do DF, de saúde ou de serviços, a ter calendário publicado com um mês de antecedência, visita a todas as regiões ao longo do ano e prioridade para a área rural e para as cidades sem unidade do Na Hora. O mesmo projeto dá protocolo a cada encaminhamento, para a pessoa acompanhar até ser atendida, e manda publicar, depois de cada visita, quantas pessoas foram atendidas e o que ficou pendente. E destinarei emenda para a unidade móvel de saúde onde ela ainda não chega."
        ],
      },
      {
        number: 26,
        title: "Cannabis medicinal pela rede pública",
        paragraphs: [
          "Tem gente no DF que trata dor crônica, autismo, Alzheimer ou epilepsia com remédio feito de cannabis, receitado por médico, mas caro demais para muitas famílias. Para a epilepsia, a rede pública já garante esse tipo de remédio. Para as outras doenças, quem tem dinheiro compra, quem não tem entra na Justiça, e o DF acaba pagando o remédio importado por ordem do juiz.",
          "Apresentarei um projeto de lei que garante, pela rede pública, os produtos de cannabis com registro na ANVISA a quem tiver receita e estiver dentro do protocolo clínico da Secretaria de Saúde, em qualquer doença em que a medicina os indique. O mesmo projeto manda decidir em avaliação aberta, com os motivos publicados, quais doenças entram no protocolo."
        ],
      }
    ]
  },
  {
    id: "educacao",
    number: 4,
    title: "Educação",
    proposals: [
      {
        number: 27,
        title: "Creche no horário e no lugar das famílias",
        paragraphs: [
          "Conseguir vaga na creche é só o primeiro passo. Se a creche fecha antes de a mãe ou o pai sair do trabalho, ou fica longe demais, a vaga não resolve. Quem trabalha no comércio, por conta própria ou em horário diferente, e quem mora na área rural, como em Tabatinga, sente isso primeiro.",
          "Apresentarei um projeto de lei que manda a inscrição na creche perguntar o horário e o lugar de que a família precisa, e manda publicar, por região, quantas famílias esperam e em que horário. Com esse mapa, as vagas novas, os convênios e o horário estendido passam a ir para onde a necessidade é maior, e a criança da área rural ganha transporte até a creche quando ela ficar longe. E destinarei emendas para construir creches nos núcleos rurais onde a espera for maior."
        ],
      },
      {
        number: 28,
        title: "Contraturno com atividade de verdade",
        paragraphs: [
          "Deixar o aluno mais horas na escola só vale a pena se esse tempo for bem usado. O risco é o contraturno virar só mais tempo dentro da sala, sem reforço, esporte ou cultura. Nas escolas rurais, como as de Tabatinga, a distância e a estrutura pesam ainda mais.",
          "Apresentarei um projeto de lei que garante no contraturno da escola pública do DF atividades de reforço escolar, esporte, cultura e ciência, com prioridade para as escolas e regiões com menos oportunidades, incluindo as rurais, e manda a escola em tempo integral crescer primeiro onde ela menos chega. O mesmo projeto manda publicar, escola por escola, que atividades existem, quantos alunos participam e o que falta de estrutura. E destinarei emendas ao orçamento para o contraturno das escolas rurais."
        ],
      },
      {
        number: 29,
        title: "Aprovados de 2022 na frente",
        paragraphs: [
          "O concurso da Secretaria de Educação de 2022 ainda está válido, e há aprovados esperando ser chamados. Ao mesmo tempo, a rede contrata professores temporários, e um concurso novo já foi autorizado. O aprovado, do professor ao fisioterapeuta, ao intérprete de Libras, ao farmacêutico e ao dentista, não sabe quantas vagas existem, quantas estão com temporários nem quando chega a sua vez.",
          "Apresentarei um projeto de lei que obriga o Governo a publicar, antes de abrir concurso novo ou contratar temporário na educação, quantas vagas e carências existem em cada cargo e região, quantos temporários ocupam essas vagas e quantos aprovados ainda esperam na lista. E, quando houver vaga num cargo com aprovados à espera, o Governo terá de explicar em público por que contrata temporário ou abre concurso novo em vez de chamá-los."
        ],
      }
    ]
  },
  {
    id: "trabalho-comercio",
    number: 5,
    title: "Trabalho, Comércio e Empreendedorismo",
    proposals: [
      {
        number: 30,
        title: "Teto do Simples Candango corrigido",
        paragraphs: [
          "Desde 2007, a microempresa do DF que fatura até R$ 120 mil por ano pode pagar um valor fixo de imposto, R$ 62,50 por mês, em vez de calcular sobre cada venda. Vale para o ICMS, de quem vende mercadoria, e para o ISS, de quem presta serviço.",
          "O limite nunca subiu, e os preços subiram. A costureira que costura hoje o mesmo que costurava em 2007 fatura mais reais pelo mesmo trabalho, passa dos R$ 120 mil e perde o benefício sem ter crescido.",
          "Apresentarei um projeto de lei que corrige esse teto e passa a atualizá-lo todo ano pela inflação, para que o pequeno empresário continue no benefício enquanto continuar pequeno. E proporei definir desde já o que substitui esse valor fixo quando a reforma tributária trocar o ICMS e o ISS pelo imposto novo."
        ],
      },
      {
        number: 31,
        title: "Comércio de bairro",
        paragraphs: [
          "O dono de loja de bairro, em Taguatinga, Ceilândia ou nas Asas, paga aluguel alto, frete caro e taxa de maquininha, e agora precisa vender também pela internet. Montar essa venda digital sozinho custa dinheiro e tempo que ele não tem.",
          "Apresentarei um projeto de lei que cria o programa de transição digital do comércio de bairro, com linha de crédito para a loja começar a vender pela internet, cursos curtos e gratuitos de vendas em vários canais e de controle financeiro, e apoio às associações comerciais que montarem plataformas coletivas de venda ou negociarem em conjunto as taxas de maquininha e de plataforma."
        ],
      },
      {
        number: 32,
        title: "Setor Comercial Sul",
        paragraphs: [
          "O Setor Comercial Sul, no meio da cidade, tem prédio inteiro vazio, sala fechada e calçada deteriorada. Quem trabalha ali convive com o abandono, e quem procura sala nova escolhe outro lugar.",
          "Apresentarei um projeto de lei que cria um programa de reocupação do Setor Comercial Sul, com desconto por tempo determinado no imposto do imóvel e no imposto sobre serviço para a empresa que ocupar sala ou prédio vazio ali, e com a obrigação de publicar todo ano quantos imóveis voltaram a ser usados e quantos empregos surgiram."
        ],
      },
      {
        number: 32,
        title: "Compromisso com as feiras do DF",
        paragraphs: [
          "As feiras do DF são onde milhares de famílias ganham a vida. De feira em feira, o problema é o mesmo: o feirante não sabe por quanto tempo tem a banca, a estrutura envelhece sem calendário de manutenção e cada melhoria depende de negociar sozinho com a administração.",
          "Assinei a Carta da Feira do Guará e assumo o mesmo compromisso com todas as feiras do DF. Apresentarei um projeto de lei que vale para o conjunto delas e fixa critério e prazo na permissão de uso, com publicação de todo ato que mude a situação de uma banca. O mesmo projeto manda publicar o calendário de vistoria e de manutenção, feira por feira, e garante crédito e capacitação para o feirante.",
          "As associações passam a ser ouvidas antes de qualquer decisão que mexa na feira, num fórum permanente. Pedirei a relação das feiras, das bancas ativas e das obras pendentes, e levarei os feirantes a uma audiência pública na Câmara Legislativa. E destinarei emendas para a estrutura das feiras, começando por onde a vistoria apontar o maior risco."
        ],
      },
      {
        number: 33,
        title: "Rota das feiras do DF",
        paragraphs: [
          "Quem visita Brasília conhece os monumentos e vai embora sem ver onde a cidade vive. As feiras são cartão-postal do DF: nelas se come bem, se compra barato, e cada uma tem a cara da sua região. Mas o ônibus turístico só passa pelos monumentos, e o feirante espera o turista chegar sozinho, sem placa, sem mapa e sem transporte até a porta.",
          "Apresentarei um projeto de lei que cria a rota das feiras do DF: uma linha turística de ônibus ligando as feiras de referência, com horário e mapa publicados, parada na entrada de cada feira e informação ao visitante no local. Um critério público define quais feiras entram no circuito e como as outras entram depois, sem lista fechada.",
          "Destinarei emendas para as paradas, a sinalização de acesso e a divulgação da rota. E pedirei ao Governo, todo ano, quantos visitantes o circuito levou a cada feira."
        ],
      },
      {
        number: 33,
        title: "Feira dos Importados, ponto turístico oficial",
        paragraphs: [
          "A Feira dos Importados, no SIA, já está no roteiro de muita gente que visita Brasília. O ônibus turístico gratuito da cidade, porém, passa só pelos monumentos e não para lá, e quem vende na feira espera o turista chegar por conta própria.",
          "Apresentarei um projeto de lei que põe a Feira dos Importados no roteiro turístico oficial do DF, com parada do ônibus turístico, placas nas vias de acesso, lugar nos mapas e guias entregues ao turista e um posto de atendimento ao turista dentro da feira. O mesmo projeto reconhece a feira como de relevante interesse cultural, social, econômico e turístico do DF. Assim o turista chega à porta de quem vende, e o dinheiro da visita fica no comércio da cidade."
        ],
      },
      {
        number: 34,
        title: "Feira segura contra incêndio",
        paragraphs: [
          "A Feira dos Importados pegou fogo duas vezes nos últimos anos, a última em maio, e dezenas de lojas foram atingidas. O plano de prevenção feito com os bombeiros, que inclui chuveiros automáticos contra incêndio, ainda está em obras.",
          "Apresentarei um projeto de lei que obriga as grandes feiras em área pública do DF a publicar o seu plano contra incêndio, com cronograma, e o resultado de cada vistoria dos bombeiros. O mesmo projeto cria uma linha de crédito do BRB, com juros baixos e prazo de carência, para o feirante que perder a mercadoria em incêndio ou desastre e para as obras de prevenção nas bancas."
        ],
      },
      {
        number: 35,
        title: "Da poupança ao primeiro negócio",
        paragraphs: [
          "A educação financeira já faz parte da Matemática na escola, e o DF já tem, com o BRB, o Prospera, programa de microcrédito orientado. Falta ligar uma coisa à outra na hora em que o jovem conclui o ensino médio.",
          "Proporei ao Governo do DF que, ao concluir o ensino médio, o jovem receba orientação sobre como cuidar do próprio dinheiro, abrir e manter um CNPJ e buscar crédito, e que quem quiser abrir o primeiro negócio tenha uma linha própria no Prospera. Proporei também vagas reservadas em cursos de tecnologia para quem se formou na rede pública."
        ],
      },
      {
        number: 36,
        title: "Passagem e lanche para quem faz curso",
        paragraphs: [
          "O DF já oferece curso gratuito de qualificação e um programa de aprendizagem que paga o jovem enquanto ele trabalha e estuda. Mas chegar à vaga custa passagem, almoço e horas sem trabalhar, e quem mais precisa do curso é justamente quem não pode passar meses sem renda.",
          "Proporei ao Governo do DF que o jovem de baixa renda receba passagem e lanche desde a primeira aula até o fim do curso. Proporei também que o Governo publique, escola por escola, onde há ensino médio com formação técnica, quais cursos e quantas vagas, e que a aprendizagem chegue ao campo, com formação para o jovem que quer ficar na propriedade da família. Pedirei quantos jovens abandonam o curso e por quê."
        ],
      },
      {
        number: 37,
        title: "Hub Aliança: trabalho remoto para cônjuges de militares",
        paragraphs: [
          "Quando o militar é transferido, a família muda junto, e a esposa ou o marido muitas vezes perde o emprego e recomeça do zero em outra cidade. No DF, onde vivem muitas famílias de militares, isso pesa na renda da casa.",
          "Apresentarei um projeto de lei que cria o programa Hub Aliança, para cônjuges de militares que moram no DF, com bolsas de estudo e cursos técnicos em profissões que podem ser exercidas a distância, e com parcerias com empresas para vagas de trabalho remoto. Assim, na próxima transferência, a carreira e a renda vão junto na mudança."
        ],
      },
      {
        number: 38,
        title: "Biotic cobrado por resultado",
        paragraphs: [
          "O DF tem um parque tecnológico, o Biotic, criado para atrair empresas de tecnologia, gerar emprego qualificado e ajudar o Governo a resolver problemas com inovação. Falta dizer, em números simples e todo ano, o que ele entrega.",
          "Apresentarei um projeto de lei que obriga a publicar, todo ano, o que o Biotic produziu: quantas empresas estão instaladas, quantos empregos técnicos existem, quantos jovens foram formados e quantas soluções o Governo testou ou passou a usar, separado da área construída. O mesmo projeto fixa metas para esses números e manda abrir, todo ano, chamada pública para empresas do parque testarem soluções para problemas concretos do DF, com seleção transparente."
        ],
      },
      {
        number: 39,
        title: "Reforma tributária no DF",
        paragraphs: [
          "A reforma tributária junta os impostos estadual e municipal sobre o consumo num imposto novo. O DF fixa por lei o seu percentual, e quem vota essa lei é a Câmara Legislativa. O comércio e os serviços estão entre os que mais sentem a troca. A reforma também devolve parte do imposto às famílias de baixa renda, e o DF pode devolver mais.",
          "Apresentarei um projeto de lei que só deixa o percentual do DF passar da referência nacional depois que o Governo publicar o estudo de impacto e ouvir comércio, serviços e consumidores em audiência pública. O mesmo projeto aumenta a parte do imposto do DF devolvida às famílias de baixa renda do Cadastro Único, começando pelas contas de luz e água e pelo gás de cozinha. Assim qualquer aumento terá de ser explicado antes, e quem ganha menos recebe mais de volta."
        ],
      },
      {
        number: 40,
        title: "Jovem Candango em dados e segurança digital",
        paragraphs: [
          "O DF já tem o Jovem Candango, que paga o jovem de 14 a 18 anos para trabalhar e estudar em órgãos públicos, e o novo ciclo abriu vagas em tecnologia da informação. O passo seguinte é levar esse jovem até as empresas de tecnologia, que procuram quem saiba cuidar de dados e de segurança digital.",
          "Apresentarei um projeto de lei que cria, dentro do Jovem Candango, uma trilha em análise de dados e segurança digital, com certificado reconhecido pelo mercado e, ao fim do contrato, encaminhamento para vaga de aprendiz em empresa de tecnologia do DF. O mesmo projeto manda publicar, todo ano, quantos jovens fizeram a trilha e quantos foram contratados."
        ],
      },
      {
        number: 79,
        title: "Feira do Guará: segurança para o feirante e feira reformada",
        paragraphs: [
          "A Feira do Guará tem mais de quatro décadas e é um dos lugares que explicam Brasília: milhares de famílias vivem do que vendem ali, e a cidade cresceu em volta dela. Quem trabalha na feira convive com duas inseguranças. A primeira é jurídica: a regra da permissão de uso muda, e o feirante não sabe se continua na banca no ano que vem. A segunda está na estrutura: telhado que pede manutenção, iluminação fraca, drenagem, limpeza, acessibilidade e área apertada para carga e descarga.",
          "Assinei a Carta da Feira do Guará, apresentada pela Ascofeg, e assumo aqui, uma por uma, as suas prioridades. Apresentarei um projeto de lei que dá estabilidade à permissão de uso, com critério público, prazo definido e a exigência de que todo ato que mude a situação de uma banca seja publicado com a sua razão. Pedirei, por requerimento, a relação desses atos, das vistorias e das obras pendentes, e levarei a feira a uma audiência pública na Câmara Legislativa, com os feirantes e suas associações. Destinarei emendas para a revitalização: telhado, iluminação, drenagem, limpeza, acessibilidade, circulação interna e carga e descarga. E proporei a entrada da Feira do Guará no roteiro turístico, cultural e gastronômico do DF, com crédito e capacitação para o pequeno comerciante."
        ],
      },
      {
        number: 80,
        title: "Entrar trabalhando e sair trabalhando",
        paragraphs: [
          "Quem está preso no DF pode trabalhar e estudar, e cada três dias trabalhados abatem um dia de pena. Isso já é lei federal, e o DF já tem uma fundação que oferece trabalho e qualificação a quem cumpre pena. O problema é o tamanho: falta vaga de trabalho e de curso lá dentro, e falta ponte para fora. Quem sai sem ocupação reincide com mais facilidade, e a família, que atravessou a pena inteira sem renda, paga a conta junto.",
          "A minha proposta é simples: entrar trabalhando e sair trabalhando. Fiscalizarei, com pedido de informação e audiência pública, quantas vagas de trabalho e de qualificação existem hoje em cada unidade prisional do DF, quantas pessoas trabalham, estudam e recebem certificado, e o que acontece com elas depois da saída. Apresentarei um projeto de lei que obriga o Governo a publicar esses números todo ano. E proporei acordos com empresas, cooperativas e entidades de formação que liguem o trabalho durante a pena ao emprego depois dela."
        ],
      },
      {
        number: 81,
        title: "Brigadista florestal: equipamento, formação e respeito",
        paragraphs: [
          "Quem combate incêndio florestal no DF trabalha em equipe temporária, contratada para enfrentar a seca e o fogo. Terminado o contrato, a equipe se desfaz e a experiência se perde. A profissão ainda não é reconhecida em lei federal, e sem esse reconhecimento o brigadista florestal tem dificuldade até para provar o que faz.",
          "Defenderei publicamente a regulamentação federal da profissão de brigadista florestal, que hoje depende de projeto em tramitação na Câmara dos Deputados, e levarei essa defesa a quem decide. No DF, farei o que cabe a uma deputada distrital: fiscalizarei os contratos temporários do órgão ambiental, com pedidos de informação sobre equipamento de proteção, treinamento, jornada, acidentes e pagamento, e levarei os brigadistas a uma audiência pública na Câmara Legislativa. E cobrarei planejamento que mantenha equipe treinada no período crítico da seca, em vez de recomeçar do zero a cada contrato."
        ],
      }
    ]
  },
  {
    id: "campo-agricultura",
    number: 6,
    title: "Campo e Agricultura",
    proposals: [
      {
        number: 41,
        title: "Estradas rurais e crédito no campo",
        paragraphs: [
          "Estrada rural ruim atrasa a produção e o caminho até a escola, e há obra começada pela metade, como na zona rural de São Sebastião, no Capão Comprido, na Aguilhada e na Nova Betânia. E, quando a lavoura quebra porque o preço despencou, como acontece com o alho, o fundo de crédito rural do DF não socorre o produtor: ele só alivia em evento climático extremo.",
          "Destinarei emendas para recuperar estradas e drenagem do campo, começando pelas que levam às escolas rurais e pelos núcleos de São Sebastião. Apresentarei um projeto de lei que põe a crise de mercado ao lado da seca no fundo de crédito rural. Pedirei quanto cada linha do fundo emprestou, e para quem, região por região, e proporei mais horários para o ônibus da zona rural de São Sebastião e um plano de equipes de assistência técnica para o campo."
        ],
      },
      {
        number: 42,
        title: "Escritura e alvará na mesma visita",
        paragraphs: [
          "Tem gente que mora há décadas numa casa que é dela e não tem o papel que prova. O mutirão das escrituras já leva o cartório ao bairro e entrega a escritura de graça, mas quem trabalha dentro de casa ainda recomeça em outro lugar e outro dia para pôr o negócio no papel. No campo é pior: quem ocupa terra pública há décadas precisa comprá-la, em parcelas por até trinta anos, e perdeu o desconto por tempo de ocupação.",
          "Apresentarei o projeto de lei que devolve esse desconto. Proporei também que o mutirão entregue, na mesma visita, a escritura da casa e a licença de quem trabalha nela, e que chegue à área rural com a assistência técnica rural na mesma mesa, para o produtor sair com o cadastro, o alvará e o andamento da escritura. E pedirei quantos ocupantes rurais esperam pela escritura, e há quanto tempo. E pedirei a lista dos processos de regularização rural que estão parados, por região e por tipo de pendência, ajudarei na articulação do Governo do DF com os órgãos federais responsáveis pelo que não é nosso e proporei que o andamento de cada pendência seja publicado."
        ],
      },
      {
        number: 43,
        title: "Água e esgoto com prazo, também no campo",
        paragraphs: [
          "Quando a rede passa na rua, a Caesb tem prazo para ligar a casa: 5 dias úteis para a água e 8 para o esgoto, se o imóvel fica a até 15 metros da rede. Quem espera mais do que isso não recebe nada em troca. E na área rural nem esse prazo vale: quem mora na chácara espera sem data.",
          "Apresentarei um projeto de lei que leva esses prazos para a área rural do DF e dá consequência ao atraso, na cidade e no campo: passado o prazo, a Caesb dá um desconto na conta do morador por cada dia de espera. O mesmo projeto obriga a Caesb a publicar, todo mês e por região, quantas ligações passaram do prazo e quantos dias cada morador esperou. E destinarei emendas para levar a rede às chácaras que ainda estão longe dela.",
          "Pedirei também os mesmos números e prazos para a ligação elétrica na área rural, cobrando transparência sobre quantas ligações estouraram o prazo para que o produtor não fique esperando no escuro."
        ],
      },
      {
        number: 44,
        title: "Segurança no campo",
        paragraphs: [
          "O DF tem um batalhão da Polícia Militar só para a área rural e um programa que cadastra as chácaras e liga os vizinhos. Mesmo assim, o socorro demora mais no campo do que na cidade, e a câmera pública raramente chega à estrada de terra. Por isso tanto produtor paga a própria câmera.",
          "Proporei ao Governo do DF um plano de câmeras para a área rural, com pontos escolhidos com as associações de produtores, e a entrada no sistema público da câmera que o produtor já pagou, sem pagar para entrar.",
          "Cobrarei também transparência sobre a distribuição de policiais no batalhão rural, por região, e destinarei emenda para a central de monitoramento nos pontos que a comunidade rural apontar."
        ],
      },
      {
        number: 45,
        title: "Compra pública do produtor local",
        paragraphs: [
          "O DF compra comida todos os dias para escolas, hospitais, presídios e restaurantes comunitários. Apresentarei um projeto de lei que obriga cada órgão do DF que compra alimento a reservar uma parte mínima dessas compras para o agricultor familiar, com prioridade ao produtor do DF e, no desempate, aos grupos de mulheres agricultoras. O mesmo projeto manda o Governo publicar, todo ano, o que cada órgão comprou, por produto e por região, e quanto veio de produtores daqui. Assim o alho, a hortaliça e a fruta do DF ganham lugar certo no prato da escola e do hospital."
        ],
      },
      {
        number: 46,
        title: "Alho com origem na etiqueta",
        paragraphs: [
          "O DF produz alho, e o produtor daqui concorre com alho de fora, parte dele com a origem trocada. É pela Ceasa que esse alho passa antes de chegar à feira e ao mercado, e quem compra continua sem saber de que país veio o que leva para casa.",
          "Apresentarei um projeto de lei que obriga a mostrar o país de origem, em letra legível, na banca da Ceasa, na feira e na gôndola do mercado, para o alho, a cebola e as demais hortaliças vendidas a granel no DF. O mesmo projeto manda a Ceasa publicar, todo mês, quanto do que entrou lá veio de fora. E pedirei esse número dos últimos cinco anos, para se saber o tamanho real do problema do produtor."
        ],
      },
      {
        number: 47,
        title: "Baunilha do DF",
        paragraphs: [
          "A baunilha já é plantada no DF e vale muito por quilo. Mas a planta leva anos para dar a primeira colheita, e a fava só ganha valor depois de curada, um processo crítico para a qualidade do produto e sua posterior entrada no mercado. O pequeno produtor não tem onde nem como fazer a cura sozinho. Sem respaldo, ele vende barato, produz sem qualidade ou corre o risco de perder a produção.",
          "Apresentarei um projeto de lei que abre no fundo de crédito rural do DF uma linha com carência ajustada ao ciclo de cada cultura, que no caso da baunilha é de pelo menos três anos, para culturas que demoram a produzir, com assistência técnica desde o plantio e prioridade para mulheres e jovens do campo. Destinarei emendas para uma central de cura compartilhada, onde o produtor possa curar, guardar e classificar a fava, e para mudas livres de doença. E proporei apoio técnico aos produtores para registrar um selo de origem da baunilha do DF, para vendê-la pelo preço que vale."
        ],
      },
      {
        number: 48,
        title: "Morango do DF",
        paragraphs: [
          "O morango do DF, plantado sobretudo em Brazlândia, estraga rápido e precisa chegar logo à banca. Quem produz pouco não tem câmara fria nem transporte refrigerado, perde parte da colheita e acaba vendendo ao atravessador pelo preço que ele quer.",
          "Destinarei emenda ao orçamento para câmaras frias compartilhadas perto das áreas produtoras, geridas com as associações de produtores. Proporei ao Governo do DF bancas fixas para o produtor de morango nas feiras oficiais e na Ceasa, com venda direta ao consumidor, e apoio à Festa do Morango de Brazlândia como vitrine de quem planta. Assim o produtor vende mais fresco, perde menos e fica com uma parte maior do preço."
        ],
      },
      {
        number: 49,
        title: "Mel do DF",
        paragraphs: [
          "O DF tem apicultores na zona rural, como no Capão Comprido, em São Sebastião. Dois problemas pesam sobre eles: o veneno pulverizado na lavoura vizinha mata as abelhas sem aviso, e quem produz pouco não tem onde extrair e envasar o mel com a inspeção sanitária que permite vender no mercado.",
          "Apresentarei um projeto de lei que obriga quem vai pulverizar agrotóxico a avisar antes os apicultores cadastrados nas redondezas, para que possam proteger as colmeias. E destinarei emenda ao orçamento para casas do mel compartilhadas, com equipamento e inspeção sanitária, geridas com as associações de apicultores, para que o mel do DF chegue ao mercado com selo e preço justo."
        ],
      },
      {
        number: 50,
        title: "Dívida rural com ajuda para renegociar",
        paragraphs: [
          "Quando a colheita quebra ou o preço despenca, a parcela do empréstimo rural aperta. Há caminhos para renegociar: o fundo de crédito rural do DF facilitou a renegociação em 2025, e o governo federal abriu novas rodadas para o produtor endividado em 2026. Mas cada caminho tem regra e papelada próprias, e o pequeno produtor precisa de ajuda para entrar.",
          "Apresentarei um projeto de lei que garante ao agricultor familiar do DF atendimento técnico para renegociar a sua dívida rural, no fundo do DF, no banco ou no programa federal, com o pedido montado junto com ele. O mesmo projeto garante orientação antes de um novo empréstimo, para a parcela caber no que a lavoura rende, e antes de assinar contrato de venda da safra. E manda publicar, todo ano, quantos produtores foram atendidos e quantos conseguiram renegociar. O mesmo projeto garante orientação sobre as garantias que servem em cada linha, inclusive o aval do próprio fundo rural do DF, e manda publicar, todo ano, quantos pedidos de crédito foram concedidos, quantos foram negados e por quê."
        ],
      },
      {
        number: 51,
        title: "Produtor de Água em todo o DF",
        paragraphs: [
          "O DF já paga o produtor rural que protege nascente e conserva o solo, pelo programa Produtor de Água, com uma pequena parte da conta de água. Mas o pagamento se concentra em poucas bacias, como a do Pipiripau e a do Descoberto, e cuida só da água.",
          "Apresentarei um projeto de lei que leva o pagamento por serviço ambiental a todas as bacias que abastecem o DF e passa a premiar também a recuperação de área degradada e o manejo que devolve matéria orgânica ao solo. O mesmo projeto dá juro menor no fundo de crédito rural a quem mantém essas práticas. E manda publicar, todo ano, quantos produtores receberam, quanto e em que região."
        ],
      },
      {
        number: 52,
        title: "Agricultura do futuro para o pequeno produtor",
        paragraphs: [
          "O DF já empresta trator às associações de pequenos produtores, pela patrulha agrícola, e o fundo de crédito rural já financia máquina para associação e cooperativa. Mas a tecnologia que reduz o trabalho pesado e o gasto de água, como irrigação automática, sensor de umidade do solo, energia solar e máquinas pequenas de plantio e colheita, ainda é cara para quem planta pouco.",
          "Apresentarei um projeto de lei que abre no fundo uma linha de inovação para o agricultor familiar comprar esses equipamentos, com juro menor e prazo para pagar com o que a tecnologia economiza. A linha vale também para equipamento de uso coletivo de associação e de cooperativa, e destinarei emendas, com critérios publicados, para estruturas e equipamentos compartilhados pelas organizações dos pequenos produtores."
        ],
      },
      {
        number: 53,
        title: "Jovem no campo, com bolsa e crédito para começar",
        paragraphs: [
          "O jovem que quer ficar no campo precisa de renda enquanto aprende e de dinheiro para começar. O DF já forma jovens rurais em gestão e empreendedorismo, pelo programa Filhos deste Solo: mais de mil desde 2019. Mas o curso termina sem bolsa e sem uma linha de crédito própria para o jovem pôr o plano em prática.",
          "Apresentarei um projeto de lei que cria uma bolsa para o jovem que termina o curso e toca o seu projeto na propriedade da família, com acompanhamento técnico. O mesmo projeto abre no fundo de crédito rural uma linha para o jovem começar, com juro menor, e manda publicar, todo ano, quantos jovens receberam a bolsa e quantos continuam no campo."
        ],
      },
      {
        number: 54,
        title: "Mulher do campo com crédito e atendimento",
        paragraphs: [
          "O DF já tem crédito rural só para mulheres, criado em 2026, e unidades móveis que levam atendimento à mulher do campo. Mas o crédito pede cadastro de produtora, e, quando a terra e o cadastro estão só no nome do marido, a agricultora fica de fora.",
          "Apresentarei um projeto de lei que garante à agricultora, nos mutirões do campo, o cadastro de produtora e a regularização da terra também no nome dela, com orientação para chegar ao crédito das mulheres. O mesmo projeto põe em lei o atendimento itinerante à mulher do campo, com calendário publicado por núcleo rural, e manda publicar, todo ano, quantas mulheres foram atendidas e quantas conseguiram o crédito."
        ],
      },
      {
        number: 55,
        title: "Banheiro em casa e água limpa no poço",
        paragraphs: [
          "Longe da rede de esgoto, a família do campo depende de fossa, e a fossa comum pode contaminar o poço de onde sai a água da casa. O DF já instala fossas ecológicas no campo, mas só para o produtor de baixa renda que vende para os programas de compra pública ou está em certificação.",
          "Apresentarei um projeto de lei que abre a fossa ecológica a toda família rural de baixa renda do Cadastro Único, produtora ou não, e inclui a construção do banheiro onde ele faltar. O mesmo projeto manda publicar, todo ano, quantas casas receberam fossa e banheiro, por região."
        ],
      },
      {
        number: 56,
        title: "Energia sem queda no campo",
        paragraphs: [
          "No campo do DF, a luz cai com frequência e demora a voltar. A queda queima equipamento, estraga a produção que precisa de frio e para a bomba de água. As reclamações contra a distribuidora de energia no DF dobraram de 2024 para 2025.",
          "Vou chamar a distribuidora à Câmara Legislativa, em audiência pública com os produtores, para apresentar um plano de obras com data para cada núcleo rural onde a luz mais falta. Pedirei que a quantidade e a duração das quedas sejam publicadas núcleo por núcleo. E proporei que o Procon do DF abra um canal próprio para o produtor pedir o ressarcimento do equipamento queimado."
        ],
      },
      {
        number: 82,
        title: "Porta única do produtor: crédito e documento num lugar só",
        paragraphs: [
          "Para conseguir crédito, o produtor rural precisa juntar certidão, prova da situação da terra, garantia e documento de mais de um órgão. Cada porta é uma viagem, e muita gente desiste no meio do caminho ou descobre tarde que faltava um papel.",
          "Apresentarei um projeto de lei que cria a porta única do produtor rural: um atendimento, presencial e pela internet, que diz qual é o caminho do pedido, que documento falta, qual órgão responde por cada etapa e que garantia serve para cada linha de crédito, inclusive o aval do fundo rural do DF. Cada pedido recebe um protocolo que o produtor acompanha até o fim, com prazo para cada etapa e resposta escrita quando algo for negado. O atendimento presencial fica garantido para quem não usa computador, e os dados do produtor só podem ser usados no próprio pedido. E pedirei ao Governo, todo ano, quantos pedidos entraram, quantos foram resolvidos e em que etapa eles travam."
        ],
      },
      {
        number: 83,
        title: "Produto do DF na prateleira",
        paragraphs: [
          "Quem planta no DF chega ao consumidor em desvantagem: o produto sai sem identificação de origem, sem as informações que o mercado exige e sem ninguém que apresente esse produtor ao comprador. Do outro lado, o consumidor não sabe reconhecer na prateleira o que foi plantado aqui.",
          "Apresentarei um projeto de lei que garante identificação de origem ao produto do agricultor do DF e apoio público para o pequeno cumprir rótulo, informação obrigatória e rastreabilidade, inclusive pela leitura de código no celular, sempre com alternativa simples para quem produz pouco ou tem internet ruim. Proporei rodadas de negócio entre produtores, cooperativas, supermercados, hotéis, restaurantes e escolas de gastronomia, com planejamento de entrega para quem tem pouca escala. E o Governo passará a publicar, todo ano, quanto cada cadeia do campo produziu e quanto valeu, para o produtor e a sociedade conhecerem a força real do nosso campo."
        ],
      },
      {
        number: 63,
        title: "Emater: assistência técnica rural como serviço essencial",
        paragraphs: [
          "Quem planta no DF depende do técnico que chega à propriedade: orienta o plantio, ajuda a montar o pedido de crédito e resolve o problema sanitário antes que ele vire prejuízo. Esse serviço é a Emater, e hoje ele tem menos gente do que a área rural precisa.",
          "A Constituição trata a assistência técnica e a extensão rural como instrumento da política agrícola, ou seja, como tarefa do Estado. Apresentarei um projeto de lei que reconhece esse serviço no DF como essencial e permanente.",
          "Com o reconhecimento em lei, o serviço fica protegido do aperto de orçamento. E trabalharei, no diálogo com a governadora, pela recomposição do quadro de técnicos da Emater, que é o que falta para o atendimento chegar a todos os núcleos rurais."
        ],
      }
    ]
  },
  {
    id: "governo-simples",
    number: 7,
    title: "Governo Simples e Integrado",
    proposals: [
      {
        number: 57,
        title: "Desburocratização e Balcão MEI",
        paragraphs: [
          "Abrir um negócio de baixo risco no DF já sai na hora, pela internet. O problema é de quem precisa de licença com vistoria, ou não se vira no computador: o pedido passa por mais de um órgão, e o dono da loja não sabe em que pé está nem com quem falar.",
          "Apresentarei um projeto de lei que fixa prazo para cada etapa da licença e dá ao pedido um número único, que mostra em qual órgão ele está e quantos dias faltam. Passado o prazo sem resposta, o negócio de risco médio funciona com licença provisória, sujeita a vistoria depois, e o de baixo risco mantém a garantia que já tem de funcionar quando o prazo vence. O mesmo projeto põe em cada região administrativa um balcão de atendimento ao pequeno negócio, para abrir, regularizar e tirar dúvidas do MEI."
        ],
      },
      {
        number: 58,
        title: "Não repetir cadastro",
        paragraphs: [
          "No DF, o morador ainda leva de um órgão a outro certidão, comprovante e cópia de documento que o próprio Governo já tem. Cada balcão exige tudo de novo, e quem perde o dia de trabalho na fila é sempre a mesma pessoa.",
          "Apresentarei um projeto de lei que dá ao morador o direito de não entregar documento ou informação que outro órgão do DF já tenha, cabendo aos órgãos buscarem esse dado entre si, com registro de quem consultou e para quê. Cada órgão terá de publicar a lista do que deixou de exigir, e quem insistir em pedir terá de dizer, por escrito e na hora, qual regra obriga. O morador continua podendo apresentar o documento quando preferir."
        ],
      },
      {
        number: 59,
        title: "Na Hora com vaga à vista",
        paragraphs: [
          "O Na Hora já atende com hora marcada, e quem chega no horário espera pouco na unidade. O aperto está em achar a vaga: cada órgão que atende ali tem a sua própria agenda, e são sete unidades fixas para todo o DF.",
          "Proporei ao Governo do DF que todos os órgãos do Na Hora usem uma agenda só, que o site mostre, serviço por serviço, em quantos dias sai a próxima vaga, e que o Na Hora chegue às regiões administrativas que ainda não têm unidade, com unidade móvel onde a fixa não couber, inclusive nos núcleos rurais, levando também os serviços do produtor. Pedirei o tempo médio até a vaga em cada serviço."
        ],
      },
      {
        number: 60,
        title: "Aviso oficial pelo WhatsApp",
        paragraphs: [
          "Muita gente perde a consulta, a vaga na creche ou o prazo de um documento porque não ficou sabendo a tempo. A carta demora, o site ninguém olha todo dia, e o celular está na mão de quase todo mundo.",
          "Apresentarei um projeto de lei que faz do WhatsApp um canal oficial do DF para avisar o morador que pedir: consulta marcada, vaga liberada na creche, documento pendente e pedido concluído, com resposta de uma pessoa quando ele precisar. O número será único e verificado, e a mensagem oficial nunca pedirá senha nem pagamento, para o golpista não se passar pelo Governo. Quem não usa o aplicativo continua sendo avisado pelos meios de hoje."
        ],
      },
      {
        number: 61,
        title: "Secretaria do Terceiro Setor",
        paragraphs: [
          "Quem cuida de gente no DF, nas organizações sociais, entrega a mesma certidão várias vezes, em secretarias diferentes. E o dinheiro de emendas chega a essas organizações por caminhos espalhados, sem um lugar só que mostre quanto foi, para quê e com qual resultado.",
          "O DF já tem uma plataforma de parcerias, criada por decreto e mantida hoje por uma unidade da Secretaria de Economia. Proporei ao Governo do DF transformá-la numa Secretaria do Terceiro Setor, com porta única para parceria, emenda e prestação de contas, e um certificado de regularidade que valha em todos os órgãos. E pedirei que cada emenda destinada a essas organizações seja publicada com valor, objetivo e resultado."
        ],
      },
      {
        number: 62,
        title: "Gratuidade no transporte com identificação segura",
        paragraphs: [
          "No DF, o idoso, o estudante e a pessoa com deficiência têm direito de andar de ônibus e de metrô sem pagar. O cartão, porém, passa de mão em mão, e quem paga a passagem acaba cobrindo a viagem de quem não tem esse direito.",
          "Apresentarei um projeto de lei que autoriza confirmar por biometria quem usa a gratuidade, sem escolher a tecnologia, que fica para a licitação. O mesmo projeto obriga a guardar só o dado necessário e apagar o resto, garante outra forma de identificação para quem não puder usar a biometria e manda auditar o sistema por gente de fora, com o resultado publicado. Nenhum dado de quem viaja pode ser vendido ou usado para outro fim."
        ],
      }
    ]
  },
  {
    id: "comunidades-cultura",
    number: 8,
    title: "Comunidades e Cultura",
    proposals: [
      {
        number: 63,
        title: "Gaúchos",
        paragraphs: [
          "A Ronda Crioula, que celebra a Revolução Farroupilha, está no calendário oficial do DF por lei, e a mesma lei manda o Governo destinar recursos todo ano para a festa. Falta saber quanto foi destinado. E os centros de tradição gaúcha seguem precisando de reforma e de estrutura para ensaios e encontros.",
          "Pedirei quanto o DF destinou à festa em cada ano e trabalharei para que a lei seja cumprida. Destinarei emendas ao orçamento para a reforma dos centros de tradição gaúcha e para as invernadas e os grupos de música e dança. E proporei ao Governo do DF que a Semana Farroupilha entre também no calendário oficial de turismo e gastronomia."
        ],
      },
      {
        number: 64,
        title: "Festival do Japão com apoio garantido",
        paragraphs: [
          "A comunidade japonesa chegou a Brasília a chamado de Juscelino, para plantar a comida que a capital nova não tinha, e boa parte dela continua no campo.",
          "Apresentarei um projeto de lei que garante o apoio do DF ao festival todo ano, dentro do orçamento, e obriga o Governo a publicar quanto destinou a ele. Pedirei também quanto o DF deu ao festival nos últimos cinco anos, ao lado dos outros eventos do mesmo calendário. E proporei uma audiência pública na Câmara Legislativa para a comunidade dizer, ela mesma, o que precisa no campo e na cidade, e destinarei emenda ao que sair de lá."
        ],
      },
      {
        number: 72,
        title: "Formação em dança, companhia e prêmio",
        paragraphs: [
          "Quem quer aprender dança em Brasília paga escola particular ou espera um projeto que dure. A cidade já teve companhia profissional de balé clássico. Durou menos de dois anos, porque não estava em lei.",
          "Apresentarei um projeto de lei que cria dois núcleos públicos de formação em dança, um no norte e outro no sul do DF. Eles recebem criança e adolescente fora do horário da escola, com professor formado e aula toda semana.",
          "O mesmo projeto cria a companhia de dança do DF, com as vagas de bailarino na lei, dinheiro no orçamento e seleção pública. A direção é colegiada, de três profissionais que já dançaram em companhia oficial de balé clássico, e não de um diretor só. Um segundo projeto cria o prêmio anual da dança, para os melhores artistas e espetáculos do ano, com critério e júri publicados."
        ],
      },
      {
        number: 73,
        title: "Os palcos da dança abertos e em uso",
        paragraphs: [
          "O Teatro Nacional reabriu em 2024 com uma das suas três salas. As outras duas estão na segunda etapa da obra. A sala de balé segue fechada. No subsolo do Centro de Dança, o Teatro da Dança está pronto no concreto, sem acabamento. E o Centro, que deveria ser a casa dos grupos e mestres da cidade, é subutilizado.",
          "Pedirei, por requerimento, o cronograma da segunda etapa do Teatro Nacional e a situação da sala de balé. E ajudarei no diálogo com a governadora para que a reabertura entregue o que a dança precisa: iluminação, som, piso próprio e equipe de palco.",
          "Apresentarei também um projeto de lei que devolve ao Centro de Dança um diretor, escolhido em lista tríplice formada pela classe, com plano de ocupação publicado. Assim o mestre, o grupo e o artista da cidade têm pauta garantida."
        ],
      }
    ]
  },
  {
    id: "sao-sebastiao",
    number: 9,
    title: "São Sebastião",
    proposals: [
      {
        number: 65,
        title: "Hospital de São Sebastião: abrir com gente dentro",
        paragraphs: [
          "O Hospital de São Sebastião já está contratado, e a obra já tem ordem de serviço. Hospital, porém, só atende quando tem gente dentro, e contratar a equipe pode levar mais tempo do que terminar o prédio.",
          "Vou acompanhar, mês a mês, o andamento da obra, o cronograma e o que já foi pago. Pedirei o plano de contratação da equipe e proporei ao Governo do DF que ele seja publicado antes da inauguração, com médicos, enfermeiros e técnicos chamados a tempo de o hospital abrir funcionando. E destinarei emenda ao orçamento para os equipamentos."
        ],
      },
      {
        number: 66,
        title: "As UBS de São Sebastião, unidade por unidade",
        paragraphs: [
          "São Sebastião tem dezoito unidades básicas de saúde, e é nelas que a família chega primeiro quando alguém adoece. Quando falta médico, enfermeiro ou estrutura no posto, é também ali que a família desiste e vai para a emergência do hospital, ou fica sem atendimento.",
          "Pedirei à Secretaria de Saúde, unidade por unidade, quantas equipes de saúde da família cada posto de São Sebastião tem, quantas deveria ter pelo tamanho da população que atende, quantos profissionais faltam e quanto tempo se espera pela primeira consulta. E destinarei emendas ao orçamento para os postos onde faltar gente e estrutura, começando pelos que estão em pior situação."
        ],
      }
    ]
  },
  {
    id: "ceilandia",
    number: 10,
    title: "Ceilândia",
    proposals: [
      {
        number: 67,
        title: "Ceilândia sem alagamento",
        paragraphs: [
          "Ceilândia alaga com chuva de poucos minutos, e há anos ouve que o Drenar DF vai chegar. O Drenar já está anunciado, mas o que o Governo licitou até agora foi o projeto de engenharia, e a obra de drenagem da cidade ainda não começou.",
          "Proporei ao Governo do DF que marque a data da licitação da obra e publique o calendário de cada etapa, bairro por bairro, para que o morador saiba quando a máquina chega à rua dele. Vou acompanhar, mês a mês, em que fase está o projeto, quando a obra será licitada e quanto já foi pago. E destinarei emendas para a drenagem dos pontos que alagam hoje, enquanto a obra grande não sai."
        ],
      },
      {
        number: 68,
        title: "Acolhimento de quem vive na rua em Ceilândia",
        paragraphs: [
          "Ceilândia tem muita gente vivendo na rua, e quem mora e trabalha no Centro e nas quadras sente isso todos os dias. Desde julho de 2026 vale uma lei nova de acolhimento dessa população, com acesso a saúde, assistência, moradia e trabalho, já regulamentada.",
          "Proporei ao Governo do DF que essa lei chegue primeiro a Ceilândia, com centro de referência e vagas de acolhimento na própria cidade, na medida de quem está na rua, e mais equipe de saúde indo até as pessoas. Pedirei quantas vagas existem hoje e quantas pessoas saíram da rua desde a lei."
        ],
      },
      {
        number: 69,
        title: "Luz de LED em toda Ceilândia",
        paragraphs: [
          "Uma parte da segurança cabe ao próprio DF: a luz da rua. A rede de Ceilândia está sendo trocada por LED, mas quem volta do trabalho de noite ainda passa por poste apagado e não sabe quando a lâmpada vai voltar a acender.",
          "Apresentarei um projeto de lei que fixa prazo para reacender a luz da rua depois da reclamação, com número de protocolo para o morador acompanhar, e que manda publicar, num mapa aberto e quadra por quadra, quais pontos já são LED e quais estão apagados. E destinarei emenda para completar a troca em Ceilândia, começando pelo Centro e pelas paradas de ônibus."
        ],
      }
    ]
  },
  {
    id: "tabatinga",
    number: 11,
    title: "Tabatinga",
    proposals: [
      {
        number: 70,
        title: "Escolas de Tabatinga consertadas",
        paragraphs: [
          "Nas escolas públicas de Tabatinga, na área rural do DF, os problemas estão à vista: um poste de energia no meio do pátio, na frente das salas; uma obra de cobertura parada, que obriga as crianças a atravessar a chuva; e aparelhos de ar-condicionado já comprados que não podem ser ligados, porque a instalação elétrica não aguenta.",
          "Destinarei emendas ao orçamento para resolver cada um desses problemas: tirar o poste do pátio, terminar a cobertura e refazer a instalação elétrica, para que os aparelhos funcionem. E destinarei emendas também para os reparos das outras escolas rurais do DF, começando pelos que põem a criança em risco."
        ],
      },
      {
        number: 71,
        title: "Feira da Lua de Tabatinga",
        paragraphs: [
          "A Feira da Lua de Tabatinga reúne produtores, feirantes e famílias da área rural. Falta o básico: banheiro, um parquinho cuidado para as crianças e mais tendas para quem quer vender e hoje fica de fora.",
          "Destinarei emendas ao orçamento para construir os banheiros, reformar o parquinho e comprar mais tendas para a Feira da Lua. Assim quem produz no campo ganha um lugar digno para vender, e a família que vai à feira ganha um espaço de convivência bem cuidado."
        ],
      }
    ]
  },
  {
    id: "estrutural",
    number: 12,
    title: "Estrutural",
    proposals: [
      {
        number: 72,
        title: "Santa Luzia: saúde, creche e ônibus",
        paragraphs: [
          "Santa Luzia, na Estrutural, tem cerca de 20 mil moradores a poucos quilômetros do centro de Brasília e ainda vive sem esgoto, sem asfalto e sem ônibus que entre no bairro. A obra de água, esgoto, drenagem e asfalto começou em novembro de 2025, e a rede de energia está sendo feita. Mas o posto de saúde tem pouca gente para atender, e sem creche as mães deixam os filhos com vizinhas.",
          "Vou acompanhar a obra para que o cronograma seja publicado e cumprido, etapa por etapa. Destinarei emendas para uma creche no bairro. E proporei ao Governo do DF mais médicos e horário estendido no posto de saúde de Santa Luzia, uma linha de ônibus que entre no bairro e iluminação nas ruas que forem sendo abertas."
        ],
      }
    ]
  },
  {
    id: "jardim-botanico",
    number: 13,
    title: "Jardim Botânico",
    proposals: [
      {
        number: 82,
        title: "Segunda saída para o Jardim Botânico",
        paragraphs: [
          "O Jardim Botânico tem 75 mil moradores e praticamente uma saída só. Todo dia útil a DF-001 para: meia hora para sair da Avenida do Sol, segundo os moradores, e o nó com a Dom Bosco e a DF-463 travado no pico. Mesmo com o viaduto do balão do Jardim Botânico, a pista afunila logo adiante.",
          "Pedirei a situação do viaduto do entroncamento da DF-001 com a DF-463: em que etapa está, o que falta para começar e se há rede de energia a remanejar. Pedirei também o projeto e o licenciamento da ligação Avenida do Sol-Ponte JK, etapa por etapa, com o que tem recurso e o que não tem.",
          "Cobrarei do DER e do Detran os ajustes de operação, que não dependem de obra: semáforos sincronizados na DF-001, faixa reversa no pico e revisão dos quebra-molas da avenida. Para a terceira faixa no acesso do balão da ESAF, que é obra, destinarei emendas."
        ],
      },
      {
        number: 83,
        title: "Travessia segura para quem anda a pé no Jardim Botânico",
        paragraphs: [
          "Atravessar a pé a DF-001 e a via de acesso à Ponte JK é um risco. No trecho comercial, quem vai ao mercado cruza pista rápida na faixa, ao lado de uma barreira eletrônica, e foi ali o atropelamento de setembro. Na altura do CCBB, quem desce do ônibus atravessa sem passagem. E as passarelas que existem pedem manutenção: no balão da ESAF, a tela tira a visão de quem dirige.",
          "Pedirei o resultado e a data dos estudos de travessia anunciados para essas vias, e a situação da passarela do Jardins Mangueiral. Destinarei emendas para passagem em desnível no trecho comercial e no CCBB, com rampa ou elevador em toda passarela nova, para a manutenção das que existem, inclusive a retirada da tela da ESAF, e para proteção nos pontos de ônibus dos dois lados.",
          "Enquanto a passagem não sair, proporei semáforo acionado pelo pedestre no trecho comercial, como solução provisória: na via da Ponte JK, a travessia tem de ser em desnível. Proporei também ciclovia na calçada, em vez de ciclofaixa tirando faixa de rolamento, e área de carga e descarga no comércio, para o caminhão não parar na pista."
        ],
      }
    ]
  },
  {
    id: "entorno-ride",
    number: 14,
    title: "Entorno e RIDE",
    proposals: [
      {
        number: 73,
        title: "Distrito industrial na divisa",
        paragraphs: [
          "Quem mora no Entorno e trabalha em Brasília passa horas na estrada todo dia, porque o emprego não está onde ele mora. Os incentivos e a infraestrutura que atraem empresas para o DF param na divisa.",
          "Proporei ao Governo do DF que negocie com o Governo de Goiás e os municípios do Entorno um consórcio para criar um distrito industrial na divisa, com terreno, acesso, energia e incentivo às empresas que contratarem moradores da região, e com meta de emprego e prazo escritos no acordo. Pedirei quantos moradores do Entorno trabalham no DF hoje, de onde saem e quanto tempo levam no caminho, para que o distrito fique perto de onde vive a maior parte deles."
        ],
      },
      {
        number: 74,
        title: "Saúde na divisa: mostrar o acordo e a conta",
        paragraphs: [
          "Uma mãe do Entorno com filho com febre alta roda dezenas de quilômetros até Brasília porque a rede da cidade dela não dá conta. O Governo anunciou que estuda um consórcio com os municípios vizinhos para administrar juntos as unidades de saúde da região.",
          "Vou pôr essa conta na mesa: pedirei quantos pacientes do Entorno o DF atendeu, quanto isso custou, quanto voltou em repasses e em que pé está o consórcio. E proporei ao Governo do DF um cronograma público da negociação com Goiás e os municípios do Entorno, com os custos, o papel de cada um e os lugares estudados para a próxima unidade de saúde da divisa."
        ],
      },
      {
        number: 75,
        title: "Bilhete único DF-Entorno",
        paragraphs: [
          "Quem sai do Entorno de madrugada paga duas passagens para chegar ao trabalho: uma no ônibus da cidade dele e outra no ônibus que cruza a divisa, com tarifa fixada pela agência federal de transportes.",
          "Proporei ao Governo do DF que negocie com Goiás, os municípios e a agência federal o acordo do bilhete único, com cronograma público cidade por cidade, começando por Águas Lindas, e destinarei emenda para a parte que cabe ao DF pagar. Pedirei em que pé está esse acordo e quanto o trabalhador vai economizar, e levarei o assunto a audiência pública na Câmara Legislativa, com os dois governos, a prefeitura e a agência federal."
        ],
      },
      {
        number: 76,
        title: "Primeiro emprego aberto ao jovem do Entorno",
        paragraphs: [
          "O jovem do Entorno concorre às vagas de Brasília e perde antes de começar. O principal programa de primeiro emprego do DF fecha duas portas para ele: o edital exige morar aqui durante todo o contrato, e a regra do programa exige ter cursado todo o ensino médio em escola pública do DF.",
          "Apresentarei um projeto de lei que revê os critérios de acesso do programa, para que o jovem que estudou em escola pública do Entorno também possa concorrer. Proporei também que o edital deixe de exigir endereço no DF durante o contrato, e que os cursos técnicos curtos sejam feitos com o Sistema S, que já atende os dois lados da divisa. E pedirei quantos jovens do Entorno tentaram entrar no programa e ficaram de fora."
        ],
      },
      {
        number: 77,
        title: "Segurança integrada na divisa",
        paragraphs: [
          "O crime atravessa a divisa todos os dias. As polícias do DF e de Goiás já fazem operações conjuntas, inclusive entre Santa Maria e Valparaíso, e Goiás está instalando câmeras nas cidades do Entorno. Mas cada operação começa e termina no dia marcado, e a integração acaba junto com ela.",
          "Apresentarei um projeto de lei que torna permanente a integração da segurança na divisa. Pelo projeto, o DF passa a propor a Goiás um acordo permanente, com sala de inteligência conjunta funcionando todos os dias, câmeras dos dois lados ligadas ao mesmo sistema e troca imediata de informação sobre veículos roubados e foragidos. O mesmo projeto manda publicar, a cada seis meses, quantas operações houve na divisa e o resultado de cada uma."
        ],
      }
    ]
  }
];

// Number cards by their visible order so new proposals can be inserted into
// the appropriate axis without leaving gaps or repeating a number.
let nextProposalNumber = 1;
export const proposalAxes: ProposalAxis[] = proposalCatalog.map((axis) => ({
  ...axis,
  proposals: axis.proposals.map((proposal) => ({
    ...proposal,
    number: nextProposalNumber++,
  })),
}));
