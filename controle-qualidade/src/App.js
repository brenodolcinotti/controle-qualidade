import { useState } from 'react';
import './style/style.css'

export default function Card() {
  const [Erro1, setErro1] = useState(0);
  const [Erro2, setErro2] = useState(0);
  const [Erro3, setErro3] = useState(0);
  const [Erro4, setErro4] = useState(0);

  function clique1() {
    setErro1(Erro1 + 1);
  }

  function clique2() {
    setErro2(Erro2 + 1);
  }

  function clique3() {
    setErro3(Erro3 + 1);
  }
   function clique4() {
    setErro4(Erro4 + 1);
  }



   function desclique1(){
    if(Erro1 > 0){
    setErro1(Erro1 - 1);
    }
  }

   function desclique2(){
    if(Erro2 > 0){
    setErro2(Erro2 - 1);
    }
  }

   function desclique3(){
    if(Erro3 > 0){
    setErro3(Erro3 - 1);
    }
  }

   function desclique4(){
    if(Erro4 > 0){
    setErro4(Erro4 - 1);
    }
  }

  return (
    <div>
      <h1>Controle de Defeitos - Linha de Produção</h1>

      <div className='cardRegistro'>
        <h2>Risco na peça - {Erro1}</h2>
        <button onClick={clique1} className='botao'>Registrar</button>
        <button onClick={desclique1} className='botao'>Retirar registro</button>
      </div>

      <div className='cardRegistro'>
        <h2>Dimensão fora do padrão - {Erro2}</h2>
        <button onClick={clique2} className='botao'>Registrar</button>
        <button onClick={desclique2} className='botao'>Retirar registro</button>
      </div>

      <div className='cardRegistro'>
        <h2>Peça trincada - {Erro3}</h2>
        <button onClick={clique3} className='botao'>Registrar</button>
        <button onClick={desclique3} className='botao'>Retirar registro</button>
      </div>

      <div className='cardRegistro'>
        <h2>Furo desalinhado - {Erro4}</h2>
        <button onClick={clique4} className='botao'>Registrar</button>
        <button onClick={desclique4} className='botao'>Retirar registro</button>
      </div>

      <div>
        {Erro1 === 0 && Erro2 === 0 && Erro3 === 0 && (
          <p>Nenhum defeito registrado até o momento.</p>
        )}
      </div>
    </div>
  );
}
