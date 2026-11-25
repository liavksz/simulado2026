import { useState } from "react";
import { dadosClima } from "./dadosClima";
import { codigosWmo } from "./codigosWmo";
import "./App.css";

function App() {
  const [busca, setBusca] = useState("");
  const [cidade, setCidade] = useState(null);

  function buscar() {
    const resultado = dadosClima.find(
      (item) => item.name.toLowerCase() === busca.toLowerCase(),
    );

    setCidade(resultado);
  }

  return (
    <div className="app">
      <div className="primeira">
        <img src="solchuva.svg" alt="" />
        <h2>Sol Chuva</h2>
        <p>O tempo certo, onde você estiver</p>
      </div>
      <div className="botao">
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Digite o nome de uma cidade..."
        />
        <button onClick={buscar}>Buscar</button>
      </div>
      {cidade && (
        <div>
          <h2>{cidade.name}</h2>
          <p>{cidade.current.temperature_2m} °C</p>
        </div>
      )}
    </div>
  );
}

export default App;
