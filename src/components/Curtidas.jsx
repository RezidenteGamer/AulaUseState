import { useState } from 'react'

function Curtidas() {
  const [curtidas, setCurtidas] = useState(0)
  const [naoCurtidas, setNaoCurtidas] = useState(0)

  return (
    <div className="componente">
      <h2>Atividade 1 - Like / Dislike</h2>
      
      <div className="botoes">
        <button 
          className="botao botao-sucesso"
          onClick={() => setCurtidas(curtidas + 1)}
        >
          👍 Curtir
        </button>
        <button 
          className="botao botao-perigo"
          onClick={() => setNaoCurtidas(naoCurtidas + 1)}
        >
          👎 Não curtir
        </button>
      </div>

      <div className="resultado">
        <div className="contador">
          👍 Curtidas: {curtidas}
        </div>
        <div className="contador">
          👎 Não curtidas: {naoCurtidas}
        </div>
      </div>
    </div>
  )
}


export default Curtidas