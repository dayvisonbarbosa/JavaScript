const painel = document.getElementById("painel");

let array = [];
let numero = "";
let acabouDeCalcular = false;

function adicionarDigito(digito) {
    if (acabouDeCalcular) {
        painel.textContent = "";
        array = [];
        acabouDeCalcular = false;
    }

    painel.textContent += digito;
    numero += digito;
}

function um() { adicionarDigito("1"); }
function dois() { adicionarDigito("2"); }
function tres() { adicionarDigito("3"); }
function quatro() { adicionarDigito("4"); }
function cinco() { adicionarDigito("5"); }
function seis() { adicionarDigito("6"); }
function sete() { adicionarDigito("7"); }
function oito() { adicionarDigito("8"); }
function nove() { adicionarDigito("9"); }
function zero() { adicionarDigito("0"); }

function prepararOperacao(novoOperador) {
    if (acabouDeCalcular) {
        acabouDeCalcular = false;
    }

    if (numero === "") return;

    array.push(Number(numero));
    array.push(novoOperador);
    painel.textContent += novoOperador;
    numero = "";
}

function somar() { prepararOperacao("+"); }
function subtrair() { prepararOperacao("-"); }
function multi() { prepararOperacao("*"); }
function divi() { prepararOperacao("/"); }

function limparTudo() {
    array = [];
    numero = "";
    acabouDeCalcular = false;
    painel.textContent = "";
}

function apagarUltimo() {
    // Se acabou de mostrar "expr = resultado", limpar tudo evita deixar um estado inconsistente
    if (acabouDeCalcular) {
        limparTudo();
        return;
    }

    // 1. Se há dígitos sendo montados no número atual, remove o último dígito dele
    if (numero.length > 0) {
        numero = numero.slice(0, -1);
        painel.textContent = painel.textContent.slice(0, -1);
        return;
    }

    // 2. Se o número atual está vazio mas há tokens no array, remove o último operador
    // e devolve o número anterior para "numero" para você poder editá-lo
    if (array.length >= 2) {
        const ultimoToken = array[array.length - 1];

        if (typeof ultimoToken === "string") {
            array.pop(); // remove o operador (ex.: "+")
            const numeroAnterior = array.pop(); // recupera o número anterior (ex.: 10)
            numero = String(numeroAnterior);
            painel.textContent = painel.textContent.slice(0, -1);
        }
    }
}

function calcularSequencia(tokens) {
    let total = tokens[0];

    for (let i = 1; i < tokens.length; i += 2) {
        const op = tokens[i];
        const proximoNumero = tokens[i + 1];

        if (op === "+") {
            total += proximoNumero;
        } else if (op === "-") {
            total -= proximoNumero;
        } else if (op === "*") {
            total *= proximoNumero;
        } else if (op === "/") {
            if (proximoNumero === 0) {
                return { erro: "Impossível dividir por 0." };
            }
            total /= proximoNumero;
        }
    }

    return { erro: null, total };
}

function igual() {
    if (numero === "" || array.length === 0) return;

    array.push(Number(numero));

    const resultado = calcularSequencia(array);

    if (resultado.erro) {
        window.alert(resultado.erro);
        limparTudo();
        return;
    }

    painel.textContent += ` = ${resultado.total}`;

    array = [];
    numero = String(resultado.total);
    acabouDeCalcular = true;
}









