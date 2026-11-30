
// ==========================================
// MEU PEQUENO UNIVERSO
// Interatividade do site
// ==========================================


// MENU PARA CELULAR

const botaoMenu = document.getElementById("menu");
const navegacao = document.getElementById("nav");

botaoMenu.addEventListener("click", function () {
  navegacao.classList.toggle("aberto");
});

document.querySelectorAll("nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    navegacao.classList.remove("aberto");
  });
});


// JANELAS DAS MEMÓRIAS

const modalMemoria = document.getElementById("modalMemoria");
const tituloModal = document.getElementById("tituloModal");
const textoModal = document.getElementById("textoModal");

function abrirMemoria(titulo, texto) {
  tituloModal.textContent = titulo;
  textoModal.textContent = texto;

  modalMemoria.showModal();
}

function fecharModal() {
  modalMemoria.close();
}


// JANELA DAS REDAÇÕES

const modalRedacao = document.getElementById("modalRedacao");
const tituloRedacao = document.getElementById("tituloRedacao");
const textoRedacao = document.getElementById("textoRedacao");

function fecharRedacao() {
  modalRedacao.close();
}


// PORTFÓLIO DE REDAÇÕES

// Cada redação possui:
// 1. Título
// 2. Categoria
// 3. Descrição
// 4. Texto completo

const redacoes = [
  {
    titulo: "Desastres ambientais",
    categoria: "TEMA 1",
    descricao: "Quando a seca encontra a enchente: impactos sociais e econômicos das mudanças no ciclo hidrológico",
    texto: "Em maio de 2024, ocorreu um dos maiores episódios de enchentes no Rio Grande do sul, atingindo mais de 300 cidades gaúchas e desabrigou milhares de pessoas. O estado, que havia enfrentado longos períodos de seca anteriormente, tinha o cenário perfeito para o caos, como: solo seco e compactado, a água da chuva não era absorvida adequadamente. Esses problemas decorrem, sobre tudo, das mudanças climáticas e da interferência humana na natureza. Diante disso, as mudanças climáticas atuam como um dos principais fatores responsáveis pela intensificação das enchentes. Segundo o IPCC, o aumento da temperatura global altera o regime de chuvas, tornando os eventos climáticos mais extremos e frequentes. Dessa forma, o acúmulo excessivo de precipitações em curtos períodos sobrecarrega rios e sistemas de drenagem, agravando as enchentes e ampliando seus impactos sociais. Além disso, a ação humana também contribui significadamente para esse cenário. A urbanização desordenada, marcada pela impermeabilização do solo e pela ocupação irregular de áreas de risco, dificulta o escoamento da água e potencializa alagamentos. Nesse contexto, a negligência no planejamento urbano intensifica os efeitos das alterações no ciclo hidrológico, afetando principalmente as populações mais vulneráveis. Desse modo, cabe ao governo adotar medidas para mitigar tais problemas, como investir em infraestrutura urbana, sistemas eficientes de drenagem e políticas de controle da ocupação do solo, também é fundamental promover a conscientização da população acerca da preservação ambiental. Assim será possível reduzir os impactos das mudanças no ciclo hidrológico."
  },

  {
    titulo: "Padrões de beleza",
    categoria: "TEMA 2",
    descricao: "A estética como imperativo: riscos e implicações do uso indiscriminado de canetas emagrecedoras.",
    texto: "A música weight watchers recem lançada pela cantora norte-americana Melanie Martinez, fala sobre como as pessoas observam o corpo dela e como ela procurou diversas formas de emagrecer, sendo por corurgues e até mesmo remédio. Nesse contexto, observa se, no Brasi, a crescente utilização de canetas emagrecedoras como solução rápida para o emagrecimento, muitas vezes sem arientação médica. Tal cenário revela não apenas a influência de padrões estéticos irrenis, mas também os riscos à saúde decorrentes do uso indiscriminado desses medicamentos. Em primeiro lugar, destaca se o papel da mídia e das redes sociais na propagação de um ideal de corpo perfeito. Plataformas digitais frequentemente promovem essa magneza extrema como a ideal perfeito, incentivando práticas imediatéstas para alcançar esses padrões. Dessa forma, muitos indivíduos, pressionados socialmente, recormem a mélodos rápidos, curio a canela, sem considerar seus efeitos colaterais. Essa busca por resultados instantâneos evidência a fragilidade da educação em saúde da população e a falta de pensamento critico diante das informações divulgadas. Além disso, é importante ressaltar os riscos fisicas e psicológicos relacionados ao uso indevido dessas substâncias. Medicarnentos como esses, quando utilizados sem acompanhamento profissional, podem causar efeitos adversos graves, como alterações hormonais e problemas metabolicos. Assim, o uso indecente dessa canela não apenas compromete a saúde física, como também agrava questões emocionais, como transtomos alimentares e ansiedade. Com tudo, o ministério da saúde, em conjunto com as midias sociais devem promover campanhas educativas que alertem sobre os riscos du uso inadequado de medicamentos para emagrecimento, com conteúdos acessiveis e informativas.Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Inteligência artificial",
    categoria: "TEMA 3",
    descricao: "O uso da Inteligência Artificial e as deepfakes: o que é real e o que é fictício na vida online?",
    texto:"A música spider web da cantora Melanie Martinez questiona una sociedade distópica, onde as pessoas estão allenadas pelo uso de inteligência artificial e não conseguem separar o que é real e irreal. Na atualidade, o uso regular da IA term como principal fonte de 'deepfakes' (audios, videos e fotos geradas por (A), é utilizada normalmente para videos em redes sociais, mas pode ser uma ferramenta para aplicação de 'golpes' ou até mesmo falsificação de documentos. O usu também esta contribuindo com a emburrecimento da sociedade, principalmente no público juvenil, onde qual quer dúvida procura usar a inteligência artificial sern questionamentos ou outros pontos de vista. Noticias do G1 sobre golpes usando deepfake estão cada vez mais presente no cotidiano, com isso a população fica mais vulnerável a esse tipo de crime, já que muitas vezes não consegue diferenciar o que é real do que é falso. Isso mostra como o uso da inteligência artificial pode trazer riscos quando não ha informação e cuidado ao utilizá-la. Nesse mesmo cenário, o uso frequente dessa ferramenta afeta a forma como nos pensamos, principalmente na geração jovem, que ao utilizar a IA não questiona as respostas e confia cegamente. A leoria do filósofo Zygmunt Bauman, mostra que a sociedade atual vive de forma rápida e superficial, onde as pessoas não param de refletir profundamente sobre as informações que recebem. Isso se relaciona diretamente com o uso da inteligência artificial, ja que muitus passam a depender dela para atiter respostas prontas, sem questionar ou buscar outros pontos de vista. Dessa forma, é essencial incentivar um uso mais consciente dessa tecnologia, valorizando o pensamento crítico e a reflexão."
  },

  {
    titulo: "Casas de apostas",
    categoria: "TEMA 4",
    descricao: "Da diversão ao endividamento: efeitos socioeconômicos das bets na vida de jovens brasileiros.",
    texto: "Com o grande desenvolvimento técnico após pandemia, as formas de aposta foram se modificando cada vez mais, tendo atualmente as famosas 'Bets' como principal plataforma de aposta entre jovens. No Brasil, esse indice cresce cada vez mais, resultando em jovens endividados e com dependências (vicios) nesses jogos. A mídia tem grande influência no crescimento desse indice. Sob esse prisma, influenciadores como Virgínia Fonseca, divulgam o 'tigrinho' em suas redes sociais propagando que a aposta é um caminho seguro para gerar renda rápida e estável, sendo que o número de endividados pelos jogos decolaram. É notório que cada vez mais jovens ficam viciados nas apostas, na música Powder da artista americana Melanie Martinez, relata o vicio por substâncias e a complexidade de largar um vício. Quando se trata de uma comunidade jovem, o estrago é muito grande, por conta da inocência é até mesmo falta de imaturidade. Com essa dependência virá um ciclo sem fim, aumentando então os números de viciados. Com tudo, as prefeituras de cada cidade deve fazer campainhas conscientizados sobre as 'bets' e como o uso pode afetar seu futuro. Também é importante a criação de leis que proibem a divulgação dessas casas, para assim não tem propagandas gerando o desejo de apostar."
  },

  {
    titulo: "Inclusão digital",
    categoria: "TEMA 5",
    descricao: "Inclusão digital no Brasil: caminhos e desafios na sociedade contemporânea.",
    texto: "No filme americano escritores da liberdade mostra uma professora que se muda para dar aula em uma escola de um bairro pobre, aonde os alunos têm rivalidades entre si. Ao decorrer da história, essa professora quer dar aulas mais elaboradas, porém a escola e nem os alunos não têm o material necessário. Ao comparar com a sociedade atual brasileira, ainda tem lugares com escassez de tecnologia, gerando uma desigualdade no país. Também é importante destacar que as oportunidades de trabalho ou formação é afetado. Sobre esse prisma, o Brasil tem uma abundância de pessoas sem acesso á tecnologia de qualidade ou até mesmo sem acesso nenhum. Com tudo, isso afeta na formação escolar, já que muitas escolas exigem trabalhos complexos que tem que serem feitos com o uso de computadores. A ingressão ao mundo do trabalho está cada vez mais técnica, nessa era de inteligência artificial as profissões estão se desenvolvendo em torno de tecnologia e computação e quem não consegue se formar ou até mesmo não ter um curso básico de computação perde oportunidades de emprego. Diante disso, o governo federal deve fornecer tecnologias básicas aos moradores com pouco poder aquisitivo, como, por exemplo, um notebook para cada família que recebe algum auxílio (bolsa família ou até o pé-de-meia), como incentivo ao estudo. Com mais pessoas no mundo tecnológico haverá um crescimento na economia do país e diminuição de índices de pessoas sem letramento digital."
  },

  {
    titulo: "Estética",
    categoria: "TEMA 6",
    descricao: "Cultura fitness: bem-estar ou busca por estética inatingível.",
    texto: "Na música weight watchers da cantora Melanie Martinez, crítica como a sociedade comenta sobre o seu corpo e como ele não se encaixa nos padrões da década. Diante disso esses padrões estão afetando a comunidade juvenil, fazendo com que os jovens busquem cada vez o 'corpo ideal'. Isso se deve principalmente por conta das redes sociais e do cinema comum(genérico). As redes sócias intensificam os jovens a terem o 'corpo perfeito' principalmente por conta dos influenciados que fazem vídeos sobre o conteúdo 'fitness' e dizem ser necessário ter aquele corpo por ser saudável, mas a realidade é que é por pura estética e padronização. Com isso, o cinema tem grande influência nesse cenário, pois na maioria dos filmes, séries e novelas os atores são sempre magros e padronizados, principalmente os que interpretam jovens (16 á 18 anos). Diante disso, a prefeitura de cada cidade no Brasil deve fazer campanhas de conscientização sobre a aceitação do seu próprio corpo e explicar o real motivo pelo qual se deve fazer exercícios, para ter uma vida saudável. O cinema também deve ter mais atores com corpos diferentes para prover a diferença e a aceitação dos que o assistem."
  },

  {
    titulo: "Agro",
    categoria: "AGRO FORTE, FUTURO SUSTENTÁVEL: EQUILÍBRIO ENTRE PRODUÇÃO E MEIO AMBIENTE",
    descricao: "Agro forte, futuro sustentável: equilíbrio entre produção e meio ambiente, discutindo caminhos possíveis para garantir a produtividade no campo sem comprometer as gerações futuras.",
    texto: "O filme animado 'Lorax, em busca da trufa perdida' se passa em uma sociedade distópica aonde as pessoas moram eu uma 'cidade de mentira', as árvores eram de plástico e o ar(vento) era vendido. No passado da história, um homem derrubou todas as árvores para criar um produto, pensando somente no lucro que ele tinha. Isso gerou o desmatamento da floresta inteira e ajudou a consolidar esse modelo de cidade, aonde não havia mais a natureza ou até mesmo ar fresco. Diante disso o Brasil tem o agronegócio negócio como principal fonte do PIB, isso traz como consequência o desmatamento de campos e a perda da biodiversidade local. Sob esse prisma, o agronegócio vem crescendo da vez mais, é valido pensar se vale a pena os danos causados para obter lucros, com as grandes queimadas e desmatamento de campos para pastagem, o território brasileiro fica severamente prejudicado, afetando a biodiversidade, principalmente na Amazônia e no Cerrado(são os principais lugares de pasto). Com isso, a perda de biodiversidade é irreversível, ambiente destruídos não vão ter mais suas formas de vida do mesmo jeito, como espécies de plantas e até mesmo animais. Diante disso, o governo federal deve criar uma lei direcionada ao agronegócio, principalmente impondo limites para o desmatamento, para evitar danos as gerações futuras." ,
  },

  {
    titulo: "Povos originários",
    categoria: "TEMA 8",
    descricao: "Povos originários e direitos constitucionais: desafios para a efetivação da cidadania indígena no Brasil.",
    texto: "No filme Avatar, estreado em 2009 e dirigido por James Cameron, se passa em outro planeta chamado Pandora aonde seres humanos criam avatares de seus corpos se transformando assim em na'vis(nativos de Pandora). No filme, os humanos vão para Pandora atrás de minérios, eles exploram o território, desmatam as florestas e descredibilizam a religião desse povo. Em questão do Brasil, esse cenário não difere, os povos indígenas que aqui vivem, sofrem com a exploração de suas terras e descriminados por sua religião ou modo de vida. Isso de deve por conta da exploração territorial e discriminação religiosa. Sob esse prisma, a busca por recursos nas terras reservadas dos povos originários é crescente, conforme o G1 terras indígenas sofrem exploração de garimpo. Nesse ano está sendo regulamentado uma lei para a extração de minérios nessas terras, contradizendo o direito das comunidades indígenas no Brasil, já que é um direito desses povos eles poderem utilizar suas terras como preferirem, sem interação de pessoas de fora. Com tudo, a descriminação religiosa também é um fator protegido pelos direitos dos indígenas. Conforme a Constituição Federal os povos indígenas têm total escolha das suas crenças e modo de vida, porém, ainda é evidente o preconceito que eles sofrem. Diante disso, cabe ao ministério dos povos indígenas com a prefeitura municipal de cada cidade, estipular uma medida contra a exploração das terras, priorizando o bem-estar dessas pessoas Também é interessante incrementar o ensino de crenças indígenas nas escolas (ensino religioso), para que o conhecimento dessas crenças seja mais fácil e sem preconceitos, para assim termos uma sociedade menos preconceutuosa."
  },

  {
    titulo: "Algoritmo",
    categoria: "TEMA 9",
    descricao: "Consumo, mídia e cultura: como referências mediadas por algoritmos influenciam os modos de vida na sociedade contemporânea.",
    texto: "O documentário O dilema das redes reproduzido pela Netflix, apresenta o funcionamento dos algoritmos e mostra como eles sãu direcionados especialmente para cada pessoa, conforme a interesse de cada usuario. Diante disso, percebe-se que as redes sociais influenciam diretamente na forma de opiniãn, hábitos e consumo. Entre os jovens esse fenómeno ocorre principalmente por conta da atuação da mídia e pela fragilidade da educação familiar sobre o uso consciente das redes. Sob esse prisma, vale destacar que a influência da midia é uma grande responsável por construir comportamentos socias nos usuários. Na música spader web da cantora americana Melanie Martinez demonstra como estamos sendo manipulados pelas redes sociais, na música é utilizado uma analogia de que a leia da aranha são as redes que està nos prendendo, sendo assim, fácil ser manipulado pelo algoritmo Logo os usuários podem passar a associar a felicidade e o pertencimento aquilo que consomem, tomando assim cada vez mais influenciados pelas referéricias digitais. Com isso, deve responsabilizar a familia por esse cenário, já que a ausência de orientação do uso dessas plataformas faz com que jovens e até mesmo crianças conectadas a esse mundo, sejam mais suscetiveis a putilicidades direcionadas, caindo assim, na teia da aranha (spider web, de Melanie Martinez). Dessa forma, a falta de diálogo sobre educação digital contribui para que o usuário não caia no logaritmo das redes. Diante disso o ministério da educação em parceria com a comunidade escolar deveni promover palestras para a conscientização do funcionamento dos algoritmos nas redes sociais e os seus maleficios. Também cabe a cada familia alertar sobre os cuidados que se deve ter ao utilizar as redes sociais. Ao tomar esses cuidados, buscamos formar uma sociedade com individuos criticos e consciente, que possam utilizar as redes sócias sem serem ou sentirem que estão manipulados."
  },

  {
    titulo: "Preservação dos monumentos históricos",
    categoria: "TEMA 10",
    descricao: "Os desafios para a preservação dos monumentos históricos no Brasil contemporâneo.",
    texto: "O Instituto do Patrimônio Histórico e Artístico Nacional (IPHAN), criado em 1937, possui como uma de suas principais funções a proteção e a valorização do patrimônio cultural brasileiro. Nesse sentido, os monumentos históricos representam importantes registros das memórias e da identidade coletiva do país. Entretanto, no Brasil contemporâneo a preservação desses espaços ainda enfrenta obstáculos, visto que a negligência do poder político e a falta de conscientização social contribui para a deterioração desses patrimônios. Sob esse prisma, culpa-se a negligência do poder político por parte dos desafios relacionados à preservação dos momentos históricos. Segundo a constituição federal de 1988 é responsabilidade do Estado em conjunto com a sociedade proteger o patrimônio cultural brasileiro. Contudo, na prática, diversos espaços históricos sofrem com a falta de manutenção restauração e investimentos adequados. Tal problemática favorece a deterioração de construções que possuem importância histórica e cultural fazendo com que parte da memória coletiva brasileira seja perdida. Dessa maneira, ausência de ações públicas efetivas contribuem para o enfraquecimento da preservação desse patrimônios dificultando a transmissão de conhecimentos históricos as futuras gerações. Além disso, a falta de conscientização da população intensifica esse problema. Conforme o sociólogo francês 'Maurice Halbwachs', a memória coletiva é construida e preservada a partir das relações estabelecidas entre os indivíduos e a sociedade. Nesse contexto, quando monumentos históricos são vistos apenas como construções antigas, sem que sua relevância cultural seja reconhecida, práticas como vandalismo, depredação e descaracterização podem ser favorecidas. Consequentemente, esses espaços perdem parte de sua função como instrumento de preservação da memória Nacional, além de afastarem as novas gerações do conhecimento sobre a própria história. Portanto, a valorização social do patrimônio é fundamental para garantir sua conservação. Com isso, o ministério da Cultura em parceria com o IPHAN, devem ampliar as políticas de preservação, por meio do aumento de investimentos destinados à restauração, a manutenção e a fiscalização desses espaços, de modo a garantir sua conservação."
   },

{
    titulo: "Exploração espacial",
    categoria: "TEMA 11",
    descricao: "Exploração espacial no século XXI: desafios para a conciliação entre avanço científico e responsabilidade social.",
    texto: "Durante a guerra fria o conflito ideológico entre os Estados Unidos e a União soviética ultrapassou os limites terrestres e alcançou o espaço, dando origem a chamada corrida espacial. Nesse contexto, o lançamento do Sputnik 1, em 1957, marcou o início de uma intensa competição científica e tecnológica entre às duas potências impulsionando importantes avanços na exploração espacial. Entretanto, na contemporaneidade a expansão das atividades espaciais também evidencia consequências negativas desse progresso. Acerca disso, a população espacial e a crescente militarização do espaço constituem obstáculos para a conciliação entre desenvolvimento científico e responsabilidade social. Sobre esse prisma, a exploração irresponsável do espaço é a culpada pela intensificação da população orbital. Nesse sentido, o filósofo Hans Jonas em sua obra 'O princípio responsabilidade', defende que o poder proporcionado pelo avanço tecnológico deve ser acompanhado de responsabilidade especialmente em relação às consequências que poderão atingir as futuras gerações. Entretanto, o aumento da quantidade de satélites, foguetes e equipamentos abandonados na órbita terrestre contribui para a formação do chamado lixo espacial, constituído por objetos artificiais e inutilizados e fragmentado fragmentos resultantes de colisões. Dessa forma, a exploração científica quando realizada sem planejamento sustentável contradize o princípio de responsabilidade defendida por Jonas, que os benefícios presentes podem gerar prejuízos para as próximas gerações."
  },

  {
    titulo: "Espécies em extinção",
    categoria: "TEMA 12",
    descricao: "Espécies em extinção e equilíbrio ecológico: desafios para a conservação da fauna brasileira.",
    texto: "No filme a Era do Gelo lançado em 2002, retrata uma sociedade composta por animais que já foram extintos e vivem em harmonia, até que eles necessitam buscar outro lugar para morar e algumas espécies encontram seu fim. Em comparação com o Brasil, essa realidade pode ocorrer futuramente, já que a destruição dos 'habitats' e o tráfico de animais silvestres destacam-se como obstáculos á conservação da fauna brasileira e á manutenção do equilíbrio ecológico. Em primeiro lugar, o tráfico de animais silvestres contribuem diretamente para a redução da biodiversidade. Nesse sentido, o filme Rio demonstra como a captura e o comércio ilegal de ameaçam a sobrevivência de espécies nativas ponto de maneira semelhante, no Brasil, animais são retirados de seus habitantes e comercializados ilegalmente, muitas vezes em condições inadequadas. Essa prática. além de provocar sofrimento aos animais reduz suas populações na natureza e prejudica a reprodução das espécies podendo levá-las a extinção. Assim, a busca pelo lucro e a falta de conscientização ambiental intensificam esse problema. Em segundo plano, a destruição dos 'habitats' representam outra ameaça à fauna brasileira. Na animação O 'Lorax', a exploração excessiva dos recursos naturais provoca a degradação do ambiente e compromete a sobrevivência dos seres vivos. Fora das telas, essa situação pode ser relacionada ao desmatamento de florestas brasileiras para a expansão agropecuária e outras atividades econômicas como consequência diversas animais perdem abrigo, alimento e condições adequadas para sobreviver, obrigados a migrar ou ficando mais vulneráveis à extinção. Dessa forma, a exploração ambiental sem planejamento compromete o equilibrio dos ecossistemas. Portanto, é necessário combater os desafios a conservação da fauna brasileira. Para isso, o instituto brasileiro do meio ambiente e dos recursos naturais renováveis em parceria com o ministério do meio ambiente e mudanças climáticas deve intensificar a fiscalização contra o tráfico de animais e o desmatamento, por operações em áreas de riscos e do fortalecimento do monitoramento ambiental de modo a responsabilizar os infratores e proteger as espécies ameaçadas a demais, as escolas devem promover campanhas de educação ambiental, com palestras e atividades educativas, para conscientizar a população sobre a importância da preservação da fauna e do equilibrio ecológico."
 },
  {
    titulo: "Migração",
    categoria: "Tema 13",
    descricao: "Migração e acolhimento: desafios da convivência em contextos globais.",
    texto: "No filme Avatar: o caminho da água lançado em 2022, mostra Jake Sully(personagem principal) e sua familia se mudando para o recife(ambiente completamente diferente do lugar onde eles moravamj por que estavam sendo perseguidos. Fora das telas, esse cenário também ocome, já que pessoas migram para fugir de conflitos armados ou crises económicas. Nesse cenário, as guerras e a midia contribuem para o agravamento da migração por sobrevivência e a senofoia. Em primeiro plano, as crises politicas e económicas estão fazendo com que as pessoas migram de seus paises para outro. Conforme noticias do G1 pós a pandemia houve uma grande demanda de estrangeiros latinos amencanos venezuelanos e jamaicanos) vindo morar no Brasil, visando uma vida melhor. Sob esse prisma, a mídia influência na propagação de xenofobia, aonde pessoas postam videos ou post ridicularizando outros povos e etnias. No filme Dora e a cidade perdida mostra a Dora tem que se mudar para a cidade grande, ela começa a frequentar a escola e percebe que ela é ridicularizada constantemente por conta do seu jeito exótico de falar e agir. Diante disso, em comparação com o Brasil, um país muito miscigenado, ainda ha preconceitos devido a mal consulta do usa da misdia. Com tudo, a ONU deve criar regulamentações para proibir permanente os conflitos públicos e económicos, também é importante que o ministério dos direitos humanos promova eventos para a conscientização da xenofobia, Vale destacar a importância da resolução desses problemas para que as pessoas não migren por somente necessidade e que não soframus preconcestus ao conviverem em paises estrangesros."
  },

  {
    titulo: "El Ninõ",
    categoria: "Tema 14",
    descricao: "“El Niño e mudanças climáticas: desafios para a preparação da sociedade diante de eventos extremos.",
    texto: "Em primeira analise, durante a guerra fria a disputa entre Estados Unidos e União soviética restimula o avanços científicos e tecnológicos para enfrentar desafios globais. Entretanto, na sociedade contemporánea, apesar do desenvolvimento da ciência, o Brasil ainda apresenta dificuldades para se comparar diante de eventos climáticos extremos como secas, enchentes e ondas de calor, intensificados pelo fenômeno El Nino e pelas mudanças climáticas. Nesse contexto, a falta de planejamento govemamental e a insistência de medidas preventivas agravam a vulnerabilidade da população. Sobre esse viés, a ausência de infraestrutura adequada constituem um dos principais obstáculos para enfrentar esse fenômeno. Nesse sentido o documentário uma verdade inconveniente, apresentado por Al Gore, alerta para os impactos do aquecimento global e para as necessidades de ações arribientais. Fora das telas, a realidade brasileira evidencia que a falta de drenagem urbana, a desmatamento e a ocupação de áreas de risca aumentaram os danos provocados por chuvas intensas e enchentes. Ademais, a falta de informação e de preparação coletiva dificulta a redução dos impacios climáticos. Nessa perspectiva, o filósofo Hans Jonas, em sua obra o principio responsabilidade defende que as ações humanas devem considerar as consequências para as gerações futuras. Entretanto, quando o poder público não promove campanhas educativas nem sistemas eficientes de alerta, a sociedade permanece despreparada para agir diante de desastres naturais. Como consequência, aumentam os riscos à vida, os prejuízos malenais e os problemas sociais decorrentes desses acontecimentos. Portanto, cabe as prefeituras e o ministério do meio ambiente, amplar os investimentos em relação de desastres climáticos, por meio da construção de sistemas de drenagem, do monitoramento de áreas de risco e da implementação de alertas antecipados. Além disso, as escolas e os meios de comunicação devem promover campanhas educativas sobre o Nino e as mudanças climáticas, com orientações práticas para emergència. Assim, seri possivel reduzir os danos causados por eventos extremos e tomar a sociedade brasileira mais preparada e resiliente."
  },

    {
    titulo: "Descarte de resíduos eletrônicos",
    categoria: "tema 17",
    descricao: "Obsolescência tecnológica e descarte de resíduos eletrônicos: desafios para a sustentabilidade no Brasil.",
    texto: "Na Físic, a entropia representa o grau de desordem de um sistema. De maneira semelhante, o descarte incorreto de resíduos eletrônicos no Brasil demonstra como a falta de organização e responsabilidade ambiental pode gerar consequências preocupantes. Nesse cenário, a ausência de locais adequados para o descarte e a falta de conscientização da população são obstáculos para a sustentabilidade no país. Sob esse prisma, o descarte incorreto de resíduos eletrônicos é um grande problema ambiental. No filme *Wall-E*, da Disney, é retratada uma sociedade distópica que poluiu o planeta em grande escala, tornando-o praticamente inabitável. Fora da ficção, essa realidade pode ser relacionada ao Brasil, visto que o consumo excessivo de aparelhos tecnológicos e o descarte inadequado desses materiais contribuem para a poluição ambiental. Dessa forma, a falta de consciência sobre os impactos desses resíduos agrava o problema. Em segundo plano, a falta de locais adequados para o descarte também dificulta a solução dessa questão. No filme *The Electric State*, produzido pela Netflix, é apresentada uma sociedade marcada pela presença excessiva de produtos tecnológicos. De maneira semelhante, a realidade brasileira evidencia que o avanço tecnológico, quando não acompanhado de responsabilidade ambiental e de infraestrutura adequada, contribui para o aumento do lixo eletrônico. Assim, a ausência de pontos de coleta acessíveis dificulta o descarte correto desses materiais. Portanto, é necessário combater os desafios relacionados ao descarte de resíduos eletrônicos no Brasil. Para isso, o Ministério do Meio Ambiente, em parceria com as empresas fabricantes de produtos tecnológicos, deve ampliar os pontos de coleta desses materiais em locais de fácil acesso, além de promover campanhas educativas nas escolas e nas redes sociais, por meio de palestras e propagandas informativas. Dessa forma, será possível conscientizar a população sobre a importância do descarte adequado e reduzir os impactos ambientais causados pelo lixo eletrônico, garantindo um futuro mais sustentável."
  }

  {
    titulo: "O respeito",
    categoria: "O RESPEITO ÀS DIFERENÇAS COMO CAMINHO PARA A SUPERAÇÃO DOS CONFLITOS SOCIAIS NA SOCIEDADE CONTEMPORÂNEA",
    descricao: "Uma reflexão sobre aprendizados e futuro.",
    texto: "Na sociedade atual, diversos conflitos sociais surgiram devido às guerras, diferenças não compreendidas, questões politicas, de género e sexualidade. Diante desse cenário, o respeito as diferenças toma se fundamental para extinguir ou minimizar tais conflitos, promovendo uma sociedade mais harmoniosa e respeitável. Além disso, o 'bullying' entre os jovens destaca se como um dos principais fatores de discriminação social. A sociedade, ao todo, deve promover o respeito às diferenças através de políticas públicas e educação, visando extinguir ou minimizar conflitos sócias e construir uma convivencia mais harmoninsa. A discriminação e herdada, pois, os pais transmitem seus preconceitos aos filhos, contribuindo para a formação de crianças preconceitupsas. Este fenómeno é ilustrado no fime Extraordinario (2017), em que crianças praticam brincadeiras estúpidas contra August, um menina com deficiência. Portanto, para promover uma convivencia social harmoniosa é necessária implementar campanhas de respeto ao próximo e de conscientização sobre a 'bullying'. Cada prefeitura, em parceria com escolas e organizações sócias, deve promover campanhas educativas e rotas de conversa para conscientizar sobre a importância do respeito às diferenças."
  }
];


// MOSTRAR AS REDAÇÕES NA TELA

const gradeRedacoes = document.getElementById("redacaoGrid");

function mostrarRedacoes(lista) {
  gradeRedacoes.innerHTML = "";

  if (lista.length === 0) {
    gradeRedacoes.innerHTML =
      '<p class="sem-resultados">Nenhuma redação encontrada. ♡</p>';

    return;
  }

  lista.forEach(function (redacao, indice) {

    const cartao = document.createElement("button");

    cartao.className = "redacao";
    cartao.type = "button";

    const categoria = document.createElement("small");
    categoria.textContent = redacao.categoria;

    const titulo = document.createElement("h3");
    titulo.textContent = redacao.titulo;

    const descricao = document.createElement("p");
    descricao.textContent = redacao.descricao;

    cartao.appendChild(categoria);
    cartao.appendChild(titulo);
    cartao.appendChild(descricao);

    cartao.addEventListener("click", function () {
      abrirRedacao(redacao);
    });

    gradeRedacoes.appendChild(cartao);
  });
}


// ABRIR UMA REDAÇÃO

function abrirRedacao(redacao) {
  tituloRedacao.textContent = redacao.titulo;
  textoRedacao.textContent = redacao.texto;

  modalRedacao.showModal();
}


// BUSCA DE REDAÇÕES

const campoBusca = document.getElementById("busca");

campoBusca.addEventListener("input", function () {
  const termo = campoBusca.value.toLowerCase().trim();

  const resultado = redacoes.filter(function (redacao) {

    return (
      redacao.titulo.toLowerCase().includes(termo) ||
      redacao.categoria.toLowerCase().includes(termo) ||
      redacao.descricao.toLowerCase().includes(termo)
    );

  });

  mostrarRedacoes(resultado);
});


// CARREGAR REDAÇÕES AO ABRIR O SITE

mostrarRedacoes(redacoes);


// FECHAR MODAIS AO CLICAR FORA

modalMemoria.addEventListener("click", function (evento) {
  if (evento.target === modalMemoria) {
    fecharModal();
  }
});

modalRedacao.addEventListener("click", function (evento) {
  if (evento.target === modalRedacao) {
    fecharRedacao();
  }
});
