console.log("bom dia");
alert("Bom dia");
function primeiro() {
let nomeUser;
nomeUser = prompt("Digite seu nome");
console.log(nomeUser);
alert("Bom dia " + nomeUser + ", Tudo Bem?");
}
function calcular() {
let num1 = parseInt(prompt("Digite o primeiro numero"));
let operador = prompt("Escolha o operador (+, - , *, /)")
let num2 = parseInt(prompt("Digite o segundo numero"));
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
function parouimpar() {
let numero = parseInt(prompt("Digite um numero")); 
if (numero % 2 == 0) {
   alert("Este numero é par")
}else {
    alert("Este numero é impar")
}
}   