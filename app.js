exibirMensagemInicial();
let numeroSorteado;
let numeroLimite = 10;
let listaNumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function verificarChute() {
  let chute = document.querySelector('input').value

  if (chute == numeroSecreto) {
    exibirTexto('h1', 'Parabéns!');

    let palavTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagem = `Você descobriu o número secreto com ${tentativas} ${palavTentativas}.`;
    exibirTexto('p', mensagem);

    document.getElementById('reiniciar').removeAttribute('disabled');
  }
  else {
    if (chute < numeroSecreto) {
      exibirTexto('p', 'O número secreto é maior!');
    }
    else {
      exibirTexto('p', 'O número secreto é menor!');
    }
    tentativas++;
    limparCampo();
  }
}

function exibirTexto (tag, texto) {
  let campo = document.querySelector(tag);
  campo.innerHTML = texto;
  responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.05});
}

function gerarNumeroAleatorio () {
  numeroSorteado = parseInt(Math.random() * numeroLimite + 1);
  
  if (listaNumerosSorteados.length == numeroLimite) {
    listaNumerosSorteados = [];
  }

  if (listaNumerosSorteados.includes(numeroSorteado)) {
    return gerarNumeroAleatorio();
  }
  else {
    listaNumerosSorteados.push(numeroSorteado);
    console.log(listaNumerosSorteados);
    return numeroSorteado;
  }

}

function limparCampo() {
  chute = document.querySelector('input');
  chute.value = '';
}

function exibirMensagemInicial() {
  exibirTexto('h1', 'Jogo: Número Secreto');
  exibirTexto('p', 'Escolha um número entre 1 e 10!');
}

function iniciarJogo () {
  exibirMensagemInicial();
  numeroSecreto = gerarNumeroAleatorio();
  tentativas = 1;
  limparCampo();
  document.getElementById('reiniciar').setAttribute('disabled', true);
}