// =====================================================
//  ✏️  EDITE SÓ ESTE ARQUIVO para personalizar o site
// =====================================================

const CONFIG = {
  nomeDela: "Isis",
  seuNome: "Gabriel",

  // Data e hora em que vocês começaram a namorar (ANO-MÊS-DIA T HORA)
  inicioNamoro: "2023-12-23T19:00:00",

  // Frase embaixo do nome na primeira tela
  subtitulo: "Preparei esse cantinho com todo o carinho do mundo pra você.",

  // Música de fundo (opcional). Ex: "musica/nossa-musica.mp3". Deixe "" para não ter.
  musica: "",

  // ---------- MENSAGENS DE AMOR ----------
  // Pode adicionar, remover ou trocar quantas quiser.
  mensagens: [
    "Te amoooooooo, você é meu coração pute-bate. 💌",
    "Você é a menina mais perfeita do mundo amorzinho, muito gotosa e muito meu amor!",
    "Você é meu pão com requeijão. 🍞❤️",
    "Parece um ursinho de tão fofinho te dou meu coração. 🧸"
  ],

  // ---------- GALERIA (fotos + vídeos juntos) ----------
  // Salve as fotos na pasta /fotos com os nomes foto1.jpg, foto2.jpg ... até foto36.jpg
  // (mude "quantidade" se tiver mais ou menos). Aceita jpg, jpeg, png e webp.
  galeria: {
    pasta: "fotos/",
    prefixo: "foto",
    quantidade: 36,
    extensoes: ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"],

    // Legendas opcionais, pelo número da foto. Pode apagar ou adicionar à vontade.
    // As antigas legendas 13 e 26 foram excluídas (essas fotos não fazem parte
    // da galeria), então a numeração foi reorganizada de 1 a 36.
    legendas: {
      1: "Nosso primeiro date 💕",
      2: "Nosso primeiro filme",
      3: "Nossa quase única foto beijando",
      4: "Cestinha uhu",
      5: "Casados",
      6: "Feios",
      7: "Linda pefeta",
      8: "Ventin bom",
      9: "Peidando e disfarçando",
      10: "Lindos fofos",
      11: "Reveion papae",
      12: "Linda você na foto eu feio",
      13: "Linda estudando minha princesa",
      14: "Beijoca",
      15: "Lindo e Linda",
      16: "Casal de novela",
      17: "Caio fofuxinho",
      18: "Pezudinha",
      19: "Desconfiada",
      20: "Te amo",
      21: "Te amo amo amo",
      22: "Espelhuda",
      23: "Praiou",
      24: "Praiou dnv",
      25: "Pizza pós praia",
      26: "Por do sol",
      27: "Te amo quero te beija",
      28: "minhoca minhoca",
      29: "Açude",
      30: "Açude 2",
      31: "raladura",
      32: "UUiiiiiiiiii",
      33: "deixa eu da um beijinho",
      34: "espetin",
      35: "malhada",
      36: "Eu feio voce linda perfeita"
    },

    // Quando tudo estiver pronto, troque para true: fotos que não existirem somem da galeria.
    // Enquanto for false, os espaços vazios aparecem como "coloque sua foto aqui".
    esconderFaltando: false
  },

  // Vídeos ficam misturados na galeria. "depoisDaFoto" diz depois de qual foto o vídeo aparece.
  // "capa" é opcional (ex: "fotos/capa1.jpg"); sem capa, usa o primeiro quadro do vídeo.
  // Dica: vídeos em .mp4 de até ~20MB cada.
  videos: [
    { src: "videos/video1.mp4", capa: "", legenda: "Um momento só nosso 🎥", depoisDaFoto: 12 },
    { src: "videos/video2.mp4", capa: "", legenda: "Esse eu assisto sempre 💖", depoisDaFoto: 24 }
  ],

  // ---------- POR QUE EU TE AMO ----------
  motivos: [
    "Porque você é a pessoa mais linda e gotosa do mundo.",
    "Porque você me faz ser muito feliz.",
    "Porque você é a menina mais perfeitinha que eu ja vi.",
    "Por que você é goidinha da minha vida.",
    "Porque você é minha bebê.",
    "Simplesmente por ser você."
  ],

  // ---------- CARTA FINAL ----------
  cartaTitulo: "Minha Isis,",
  cartaTexto:
    "Obrigado por toda nossa história juntos meu amor, todos os momentos com você foram especiais.\n" +
      "Você torna minha vida mais feliz e alegre e é por isso que eu te amo muito, muito obrigado por estar na minha vida bebe, te amo muito.",
  cartaAssinatura: "Com todo meu amor, Gabriel 💖",

  // Pergunta do botão final
  botaoFinal: "Quer continuar nessa história comigo? 💘",
  respostaFinal: "Eu te amo, Isis! Hoje, amanhã e sempre. ❤️"
};
