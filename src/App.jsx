import { useState } from 'react'
import Curtidas from './components/Curtidas'
import ControleNota from './components/ControleNota'
import Votacao from './components/Votacao'
import Carrinho from './components/Carrinho'
import ConversorTemperatura from './components/ConversorTemperatura'
import Progresso from './components/Progresso'
import './App.css'

function Aplicativo() {
  return (
    <div className="aplicativo">
      <header className="cabecalho">
        <h1>Atividades useState</h1>
      </header>

      <div className="container-atividades">
        <div className="atividade-card">
          <div className="atividade-numero">1</div>
          <Curtidas />
        </div>
        
        <div className="atividade-card">
          <div className="atividade-numero">2</div>
          <ControleNota />
        </div>
        
        <div className="atividade-card">
          <div className="atividade-numero">3</div>
          <Votacao />
        </div>
        
        <div className="atividade-card">
          <div className="atividade-numero">4</div>
          <Carrinho />
        </div>
        
        <div className="atividade-card">
          <div className="atividade-numero">5</div>
          <ConversorTemperatura />
        </div>
        
        <div className="atividade-card">
          <div className="atividade-numero">6</div>
          <Progresso />
        </div>
      </div>
    </div>
  )
}


export default Aplicativo