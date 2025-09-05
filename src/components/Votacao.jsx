import { useState } from 'react'

function Votacao() {
  const [opcaoA, setOpcaoA] = useState(0)
  const [opcaoB, setOpcaoB] = useState(0)
  const [opcaoC, setOpcaoC] = useState(0)

  const totalDeVotos = opcaoA + opcaoB + opcaoC

  return (
    <div className="componente">
      <h2>Atividade 3 - Votação de Opções</h2>
      
      <div className="botoes">
        <button 
          className="botao botao-primario"
          onClick={() => setOpcaoA(opcaoA + 1)}
        >
          Votar na Opção A
        </button>
        <button 
          className="botao botao-sucesso"
          onClick={() => setOpcaoB(opcaoB + 1)}
        >
          Votar na Opção B
        </button>
        <button 
          className="botao botao-aviso"
          onClick={() => setOpcaoC(opcaoC + 1)}
        >
          Votar na Opção C
        </button>
      </div>

      <div className="resultado">
        <h3>Placar de Votos:</h3>
        <div className="resultado-votacao">
          <div className="opcao-votos">
            <h4>Opção A</h4>
            <span>{opcaoA}</span>
          </div>
          <div className="opcao-votos">
            <h4>Opção B</h4>
            <span>{opcaoB}</span>
          </div>
          <div className="opcao-votos">
            <h4>Opção C</h4>
            <span>{opcaoC}</span>
          </div>
        </div>
        <p style={{ marginTop: '15px', fontWeight: 'bold' }}>
          Total de votos: {totalDeVotos}
        </p>
      </div>
    </div>
  )
}

export default Votacao