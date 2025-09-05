import { useState } from 'react'

function ControleNota() {
  const [nota, setNota] = useState('')
  const [nome, setNome] = useState('')

  const obterStatusAluno = () => {
    const notaNumero = parseFloat(nota)
    if (isNaN(notaNumero)) return ''
    return notaNumero >= 7 ? 'Aprovado' : 'Reprovado'
  }

  return (
    <div className="componente">
      <h2>Atividade 2 - Controle de Nota</h2>
      
      <div className="grupo-formulario">
        <label>Nome do Aluno:</label>
        <input 
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite o nome do aluno"
        />
      </div>

      <div className="grupo-formulario">
        <label>Nota:</label>
        <input 
          type="number"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          placeholder="Digite a nota (0-10)"
          min="0"
          max="10"
          step="0.1"
        />
      </div>

      {nome && nota && (
        <div className="resultado">
          <h3>Resultado:</h3>
          <p><strong>Aluno:</strong> {nome}</p>
          <p><strong>Nota:</strong> {nota}</p>
          <p className={obterStatusAluno() === 'Aprovado' ? 'status-aprovado' : 'status-reprovado'}>
            <strong>Status:</strong> {obterStatusAluno()}
          </p>
        </div>
      )}
    </div>
  )
}

export default ControleNota