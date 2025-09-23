//Declarei as variaveis globais
let nomeUser;
let num1;
let num2;
let operador;
let idadeUser;


//Uma function é um comando usado para dar ação quando chamado
function calcular() {
    num1 = parseInt(prompt("Digite um numero!"));
    operador = prompt("Escolha o operador (+, -, *, /)");
    num2 = parseInt(prompt("Digite um numero"));

    if(operador == "+") {
    alert("o resultado é: " + (num1 + num2));
} else if(operador == "-") {
    alert("O resultado é: " + (num1 - num2));
} else if(operador == "*") {
    alert("O resultado é: " + (num1 * num2));
} else if(operador == "/") {
    alert("O resultado é: " + (num1 / num2));
} else {
    alert("Número inválido");
    }
}

//Par ou impar é uma function que identifica e diferencia o numero digitado pelo usuario 
function identificar() {
    num1 = parseInt(prompt("Digite um numero")); 
if (num1 % 2 == 0) {
   alert("Este numero é par")
}else {
    alert("Este numero é impar")
}
}

function idade() {
    idadeUser = parseInt(prompt("Digite Sua Idade"));
    if (idadeUser >=18) {
        alert("Apto")
    }else {
        alert("Inapto")
    }
}
