import './App.css'
import { useState } from 'react'


function App() {
  const [numero, setNumero] = useState(0);
  const [resultado, setResultado] = useState("Aguardando número...");

  const handleChange = (event) => {
  const valorDigitado = event.target.value;

    if (valorDigitado === "") {
      setNumero('');
      setResultado("Aguardando número...");
      return;
    }

    const num = +valorDigitado;
    setNumero(num);

    if (isNaN(num)) {
      setResultado("Valor inválido.");
    } else if (num % 2 === 0) {
      setResultado(`O número ${num} é PAR.`);
    } else {
      setResultado(`O número ${num} é ÍMPAR.`);
    }
  };


  return (
    <div className='conteiner'>
      <h1>Bem vindo ao par ou impar!</h1>
      <img className='logo'
        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq03UK2Lk7SR-F3EnQJTV-QnH35Q5GHaXK7g&s' 
        alt="Par ou ímpar"
      />
      <p>Escolha um número</p>
      <input
        type="number"
        placeholder="Digite um número"
        onChange={handleChange}
        
      />
      <h2>Resultado: {resultado}</h2>
      <p>Você digitou: <strong>{numero !== '' ? numero : 'nenhum número'}</strong></p>
    </div>
  );
}

export default App;


