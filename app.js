//linkar tag HTML com o JS.
//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do número secreto';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Escolha o número entre 1 e 10';

//criar uma lista, nesse caso sem elementos "vazia".
let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

//declarar função.
function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}

function exibirMensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha o número entre 1 e 10');
}

exibirMensagemInicial();

//chamar função declarada.
//exibirTextoNaTela('h1', 'Jogo do número secreto');
//exibirTextoNaTela('p', 'Escolha o número entre 1 e 10');

//declarar função e receber valores.
function verificarChute(){
    let chute = document.querySelector('input').value;
    
    if(chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!');

        //condição if e else para variável.
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;

        exibirTextoNaTela('p', mensagemTentativas);
        
        //remover um atributo.
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(chute > numeroSecreto){
            exibirTextoNaTela('p', 'O número secreto é menor');
        }else{
            exibirTextoNaTela('p', 'O número secreto é maior');
        }
        tentativas++;
        limparCampo();
    }
}

//função com retorno, mas sem parâmetro.
function gerarNumeroAleatorio() {
    let NumeroEscolhido = parseInt(Math.random() *numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if(quantidadeDeElementosNaLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }
    if(listaDeNumerosSorteados.includes(NumeroEscolhido)){
        return gerarNumeroAleatorio();
    }else{
        listaDeNumerosSorteados.push(NumeroEscolhido);
        return NumeroEscolhido;
    }
    //Para remover o último elemento, você pode usar o método pop.
    //listaDeNumerosSorteados.pop();
    
}

//função para limpar valores.
function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

//função para reiniciar
function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    //setar um estado de verdadeiro ou falso para um atributo.
    document.getElementById('reiniciar').setAttribute('disabled', true);
}