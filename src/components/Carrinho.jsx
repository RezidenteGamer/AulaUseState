import { useState } from 'react'

function Carrinho() {
  const [quantidade, setQuantidade] = useState(1)
  const valorPorUnidade = 50.00

  const aumentarQtd = () => {
    setQuantidade(quantidade + 1)
  }

  const diminuirQtd = () => {
    if (quantidade > 1) {
      setQuantidade(quantidade - 1)
    }
  }

  const valorTotal = quantidade * valorPorUnidade

  return (
    <div className="componente">
      <h2>Atividade 4 - Controle de Carrinho</h2>
      
      <div className="info-carrinho">
        <div>
          <h4>Produto: Camiseta Premium</h4>
          <p>Valor unitário: R$ {valorPorUnidade.toFixed(2)}</p>
        </div>
        
        <div className="controle-quantidade">
          <button 
            className="botao-quantidade botao-perigo"
            onClick={diminuirQtd}
            disabled={quantidade <= 1}
          >
            -
          </button>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
            {quantidade}
          </span>
          <button 
            className="botao-quantidade botao-sucesso"
            onClick={aumentarQtd}
          >
            +
          </button>
        </div>
      </div>

      <div className="resultado">
        <div className="contador">
          Quantidade: {quantidade}
        </div>
        <div className="contador" style={{ color: '#28a745' }}>
          Valor Total: R$ {valorTotal.toFixed(2)}
        </div>
      </div>
    </div>
  )
}

export default Carrinho