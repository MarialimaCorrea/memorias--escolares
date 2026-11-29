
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
    titulo: "TEMA 1",
    categoria: "Desastres ambientais",
    descricao: "Quando a seca encontra a enchente: impactos sociais e econômicos das mudanças no ciclo hidrológico",
    texto: "Em maio de 2024, ocorreu um dos maiores episódios de enchentes no Rio Grande do sul, atingindo mais de 300 cidades gaúchas e desabrigou milhares de pessoas. O estado, que havia enfrentado longos períodos de seca anteriormente, tinha o cenário perfeito para o caos, como: solo seco e compactado, a água da chuva não era absorvida adequadamente. Esses problemas decorrem, sobre tudo, das mudanças climáticas e da interferência humana na natureza. Diante disso, as mudanças climáticas atuam como um dos principais fatores responsáveis pela intensificação das enchentes. Segundo o IPCC, o aumento da temperatura global altera o regime de chuvas, tornando os eventos climáticos mais extremos e frequentes. Dessa forma, o acúmulo excessivo de precipitações em curtos períodos sobrecarrega rios e sistemas de drenagem, agravando as enchentes e ampliando seus impactos sociais. Além disso, a ação humana também contribui significadamente para esse cenário. A urbanização desordenada, marcada pela impermeabilização do solo e pela ocupação irregular de áreas de risco, dificulta o escoamento da água e potencializa alagamentos. Nesse contexto, a negligência no planejamento urbano intensifica os efeitos das alterações no ciclo hidrológico, afetando principalmente as populações mais vulneráveis. Desse modo, cabe ao governo adotar medidas para mitigar tais problemas, como investir em infraestrutura urbana, sistemas eficientes de drenagem e políticas de controle da ocupação do solo, também é fundamental promover a conscientização da população acerca da preservação ambiental. Assim será possível reduzir os impactos das mudanças no ciclo hidrológico."
  },

  {
    titulo: "Desafios ambientais",
    categoria: "Meio ambiente",
    descricao: "Preservação e responsabilidade ambiental.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Cultura e memória",
    categoria: "Sociedade",
    descricao: "A importância de preservar histórias.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Juventude e tecnologia",
    categoria: "Tecnologia",
    descricao: "Os impactos da tecnologia na juventude.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Desigualdade social",
    categoria: "Sociedade",
    descricao: "Os obstáculos à construção de uma sociedade justa.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Saúde e qualidade de vida",
    categoria: "Saúde",
    descricao: "Reflexões sobre bem-estar.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "O futuro das cidades",
    categoria: "Urbanismo",
    descricao: "Espaços urbanos e cidadania.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Consumo consciente",
    categoria: "Meio ambiente",
    descricao: "Hábitos de consumo e sustentabilidade.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "A força da leitura",
    categoria: "Educação",
    descricao: "Como a leitura amplia perspectivas.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Inclusão e diversidade",
    categoria: "Sociedade",
    descricao: "A importância do respeito às diferenças.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Desafios da comunicação",
    categoria: "Tecnologia",
    descricao: "O papel da informação.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Patrimônio histórico",
    categoria: "Cultura",
    descricao: "A preservação da memória coletiva.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Cidadania digital",
    categoria: "Tecnologia",
    descricao: "Direitos e responsabilidade digital.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Ciência e sociedade",
    categoria: "Ciência",
    descricao: "Como o conhecimento transforma o mundo.",
    texto: "Adicione aqui o texto completo desta redação."
  },

  {
    titulo: "Novos caminhos",
    categoria: "Reflexão",
    descricao: "Uma reflexão sobre aprendizados e futuro.",
    texto: "Adicione aqui o texto completo desta redação."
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
