/* Simulador de Calculadora com Histórico em Array

Um painel simples onde você informa dois números e escolhe a operação (soma, subtracao, multiplicacao, divisao), com o resultado exibido na tela e registrado em um array de histórico.

O que exercitar: Funções declaradas, arrow functions e retorno de valores para cada operação.

Como encaixar arrays e lógica: Guardar os resultados em um array, exibir a lista na tela com .forEach(), limpar ou inverter a ordem com .reverse() e usar operador ternário para tratar casos como divisão por zero ou lista vazia.

Toque extra da playlist: Usar uma variável com o nome da operação para disparar a função correspondente de forma dinâmica. */

const select = document.getElementById("select");
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");

function limparCampos() {
    num1.value = "";
    num2.value = "";
    num1.focus();
}

function adicionarHistorico(n1, operador, n2, resultado) {
    const opcao = document.createElement("option");
    opcao.textContent = `${n1} ${operador} ${n2} = ${resultado}`;
    select.appendChild(opcao);
    limparCampos();
}

function obterNumeros() {
    if (num1.value === "" || num2.value === "") {
        window.alert("Digite dois números primeiro.");
        return null;
    }

    const n1 = Number(num1.value);
    const n2 = Number(num2.value);

    if (Number.isNaN(n1) || Number.isNaN(n2)) {
        window.alert("Valores inválidos.");
        return null;
    }

    return { n1, n2 };
}

const somar = () => {
    const numeros = obterNumeros();
    if (!numeros) return;

    const { n1, n2 } = numeros;
    adicionarHistorico(n1, "+", n2, n1 + n2);
};

const subtrair = () => {
    const numeros = obterNumeros();
    if (!numeros) return;

    const { n1, n2 } = numeros;
    adicionarHistorico(n1, "-", n2, n1 - n2);
};

const multiplicar = () => {
    const numeros = obterNumeros();
    if (!numeros) return;

    const { n1, n2 } = numeros;
    adicionarHistorico(n1, "*", n2, n1 * n2);
};

const dividir = () => {
    const numeros = obterNumeros();
    if (!numeros) return;

    const { n1, n2 } = numeros;

    if (n2 === 0) {
        window.alert("Impossível dividir por 0.");
        limparCampos();
        return;
    }

    adicionarHistorico(n1, "/", n2, n1 / n2);
};







