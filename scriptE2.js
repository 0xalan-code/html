 function parouimpar() {
    const numero = parseInt(document.getElementById('numero').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(numero)) {
      resultado.textContent = 'Por favor, digite um número válido.';
    } else if (numero % 2 === 0) {
      resultado.textContent = `The Number ${numero} is Even.`;
      
    } else {
      resultado.textContent = `The number ${numero} is Odd.`;
    }
  }