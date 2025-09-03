// Função: contagem()
// Objetivo: Receber um número do usuário e listar de seu valor até 500,
//           indicando se cada número é par ou ímpar.
function contagem() {
    // Obtém o valor digitado pelo usuário
    let numeroUsuario = document.getElementById('input-contagem').value;
    let mensagem = "";

    // Loop de 'numeroUsuario' até 500
    for (let i = numeroUsuario; i <= 500; i++) {
        // Verifica se o número é par ou ímpar
        if (i % 2 === 0) {
            mensagem += `${i} - par\n`;
        } else {
            mensagem += `${i} - ímpar\n`;
        }
    }
    // Finaliza com uma mensagem de término
    mensagem += "\nTERMINOU!!!";

    // Exibe a resposta na div "answer"
    document.getElementById('answer').innerHTML = mensagem.replace(/\n/g, "<br>");
}

// Função: tabuada()
// Objetivo: Gerar a tabuada (de 1 a 10) para o número digitado pelo usuário,
//           utilizando um loop "do...while".
function tabuada() {
    // Captura o valor do usuário
    let numeroUsuario = document.getElementById('input-tabuada').value;
    let mensagem = "";
    let contador = 1;

    // Executa pelo menos uma vez e continua até 10
    do {
        mensagem += `${numeroUsuario} x ${contador} = ${numeroUsuario * contador}\n`;
        contador++;
    } while (contador <= 10);

    // Exibe o resultado na div "answer"
    document.getElementById('answer').innerHTML = mensagem.replace(/\n/g, "<br>");
}

// Função: inicioEFim()
// Objetivo: Receber dois números (início e fim) e mostrar todos os valores
//           entre eles, indicando o primeiro e o último.
//           Caso o início seja maior ou igual ao fim, mostra um aviso.
function inicioEFim() {
    // Pega os valores dos inputs e converte para número
    let inicio = parseInt(document.getElementById('if-inicio').value);
    let fim = parseInt(document.getElementById('if-fim').value);
    let contador = inicio;
    let mensagem = "";

    // Caso inválido: início maior ou igual ao fim
    if (inicio >= fim) {
        document.getElementById('answer').innerHTML =
            'Parece que o número final é menor ou igual que o número inicial.';
    } else {
        // Enquanto o contador não passar do fim
        while (contador <= fim) {
            if (contador === inicio) {
                mensagem += `${contador} - INÍCIO\n`;
            } else if (contador === fim) {
                mensagem += `${contador} - FIM`;
            } else {
                mensagem += `${contador}\n`;
            }
            contador++;
        }

        // Exibe o resultado na div "answer"
        document.getElementById('answer').innerHTML = mensagem.replace(/\n/g, "<br>");
    }
}

// Função: showDisplay()
// Objetivo: Exibir o conjunto de inputs referente ao exercício escolhido,
//           escondendo os demais. Também limpa os inputs e reinicia a div de resposta.
function showDisplay(id) {
    // Esconde todos os blocos de input
    const inputs = document.querySelectorAll('.input-box');
    inputs.forEach(input => {
        input.style.display = 'none';
    });

    // Mostra o bloco do exercício selecionado
    const inputSelect = document.getElementById(id);
    if (inputSelect) {
        inputSelect.style.display = 'flex';
    }

    // Esconde o texto inicial de introdução
    const intro = document.getElementById('intro');
    if (intro) {
        intro.style.display = 'none';
    }

    // Reinicia a resposta
    const answer = document.getElementById('answer');
    if (answer) {
        answer.innerHTML = '<p id="blink" class="blink">Carregando sua resposta</p>';
    }

    // Limpa todos os campos de texto
    const allInputs = document.querySelectorAll('input[type="text"]');
    allInputs.forEach(inp => inp.value = "");
}