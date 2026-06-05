function mostrarCarta(tipo) {
  let texto = "";

  if (tipo === "amor") {
    texto = "Eu amo seu jeito, seu sorriso, sua força e a forma como você transforma meus dias em algo melhor.";
  }

  if (tipo === "momento") {
    texto = "Meu momento favorito é qualquer momento em que eu esteja do seu lado.";
  }

  if (tipo === "futuro") {
    texto = "Eu imagino uma vida inteira ao seu lado, cheia de amor, conquistas e sonhos realizados juntos.";
  }

  if (tipo === "surpresa") {
    texto = "A maior surpresa da minha vida foi descobrir que uma pessoa tão incrível quanto você existia.";
  }

  document.getElementById("textoCarta").innerHTML = texto;
}

const motivos = [
  "Porque você me faz sorrir mesmo nos dias difíceis.",
  "Porque seu jeito me encanta.",
  "Porque você é minha paz.",
  "Porque você é linda por dentro e por fora.",
  "Porque estar com você deixa tudo melhor.",
  "Porque eu amo conversar com você.",
  "Porque você me inspira a ser melhor.",
  "Porque seu abraço é meu lugar favorito.",
  "Porque você é especial de um jeito único.",
  "Porque eu amo viver essa história com você."
];

function mostrarMotivo() {
  const sorteio = Math.floor(Math.random() * motivos.length);
  document.getElementById("motivo").innerHTML = motivos[sorteio];
}

const perguntas = [
  {
    pergunta: "Onde tudo começou?",
    opcoes: ["Na escola", "No ponto de ônibus", "No shopping"],
    correta: 1
  },
  {
    pergunta: "Em qual rede social eu tentei te seguir por mais de um mês?",
    opcoes: ["TikTok", "Instagram", "Facebook"],
    correta: 1
  },
  {
    pergunta: "Qual é a cor favorita do Luiz?",
    opcoes: ["Amarelo", "Azul", "Verde"],
    correta: 0
  },
  {
    pergunta: "Quem falou 'eu te amo' primeiro?",
    opcoes: ["Luiz ❤️", "Duda ❤️", "Falamos juntos"],
    correta: 0
  },
  {
    pergunta: "Quem teve a primeira iniciativa?",
    opcoes: ["Luiz ❤️", "Duda ❤️", "Os dois"],
    correta: 1
  },
  {
    pergunta: "Quantos filhos queremos ter?",
    opcoes: ["1", "2", "3"],
    correta: 1
  },
  {
    pergunta: "Em que dia eu te pedi em namoro?",
    opcoes: ["20/12/2025", "21/11/2025", "22/12/2025"],
    correta: 0
  },
  {
    pergunta: "Do que sua mãe me chama?",
    opcoes: ["Luiz", "Canela Seca", "Cigarro Solto"],
    correta: 1
  }
];

let perguntaAtual = 0;
let pontos = 0;

function iniciarQuiz() {
  perguntaAtual = 0;
  pontos = 0;
  mostrarPergunta();
}

function mostrarPergunta() {
  document.getElementById("resultadoQuiz").innerHTML = "";
  document.getElementById("pergunta").innerHTML = perguntas[perguntaAtual].pergunta;

  let html = "";

  perguntas[perguntaAtual].opcoes.forEach(function(opcao, i) {
    html += '<button onclick="responder(' + i + ')">' + opcao + '</button>';
  });

  document.getElementById("respostas").innerHTML = html;
}

function responder(indice) {
  if (indice === perguntas[perguntaAtual].correta) {
    pontos++;
    document.getElementById("resultadoQuiz").innerHTML = "❤️ Acertou!";
  } else {
    document.getElementById("resultadoQuiz").innerHTML = "😅 Errou!";
  }

  perguntaAtual++;

  if (perguntaAtual < perguntas.length) {
    setTimeout(mostrarPergunta, 1000);
  } else {
    setTimeout(mostrarResultado, 1000);
  }
}

function mostrarResultado() {
  document.getElementById("pergunta").innerHTML = "🏆 Resultado Final ❤️";
  document.getElementById("respostas").innerHTML = "";

  let mensagem = "";

  if (pontos <= 3) {
    mensagem = "😅 Você precisa estudar nossa história melhor!";
  } else if (pontos <= 6) {
    mensagem = "❤️ Você conhece bem nossa história!";
  } else {
    mensagem = "👑 Parabéns meu amor! Você sabe tudo sobre nós e desbloqueou meu coração para sempre ❤️<br><br>Seu prêmio é um beijo, um abraço e mais 50 anos ao meu lado 🥰";
  }

  document.getElementById("resultadoQuiz").innerHTML =
    "Você acertou " + pontos + " de " + perguntas.length + " perguntas!<br><br>" + mensagem;
}