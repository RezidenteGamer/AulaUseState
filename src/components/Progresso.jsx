import { useState } from 'react'

function Progresso() {
  const [progresso, setProgresso] = useState(0)

  const aumentarPorcentagem = () => {
    if (progresso < 100) {
      setProgresso(progresso + 10)
    }
  }

  const diminuirPorcentagem = () => {
    if (progresso > 0) {
      setProgresso(progresso - 10)
    }
  }

  return (
    <div className="componente">
      <h2>Atividade 6 - Barra de Progresso</h2>
      
      <div className="botoes">
        <button 
          className="botao botao-sucesso"
          onClick={aumentarPorcentagem}
          disabled={progresso >= 100}
        >
          +10%
        </button>
        <button 
          className="botao botao-perigo"
          onClick={diminuirPorcentagem}
          disabled={progresso <= 0}
        >
          -10%
        </button>
      </div>

      <div className="container-progresso">
        <div className="progresso-barra">
          <div 
            className="progresso-preenchimento"
            style={{ width: `${progresso}%` }}
          >
            {progresso > 0 && `${progresso}%`}
          </div>
        </div>
        <div className="progresso-texto">
          Progresso: {progresso}%
        </div>
      </div>

      <div className="resultado">
        <p style={{ 
          color: progresso === 100 ? '#28a745' : progresso === 0 ? '#dc3545' : '#007bff',
          fontWeight: 'bold' 
        }}>
          {progresso === 100 ? '🎉 Completo!' : 
           progresso === 0 ? '⏳ Não iniciado' : 
           '🚀 Em andamento'}
        </p>
      </div>
    </div>
  )
}

export default Progresso