import { useState } from 'react'

function ConversorTemperatura() {
  const [celsius, setCelsius] = useState('')

  const fahrenheit = celsius !== '' ? (parseFloat(celsius) * 9/5) + 32 : ''

  return (
    <div className="componente">
      <h2>Atividade 5 - Conversor de Temperatura</h2>
      
      <div className="grupo-formulario">
        <label>Temperatura em Celsius:</label>
        <input 
          type="number"
          value={celsius}
          onChange={(e) => setCelsius(e.target.value)}
          placeholder="Digite a temperatura em °C"
        />
      </div>

      {celsius !== '' && !isNaN(fahrenheit) && (
        <div className="resultado">
          <div className="resultado-temperatura">
            {celsius}°C = {fahrenheit.toFixed(2)}°F
          </div>
          <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
            Fórmula: (°C × 9/5) + 32 = °F
          </p>
        </div>
      )}
    </div>
  )
}

export default ConversorTemperatura