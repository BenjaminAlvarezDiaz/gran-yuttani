import {BEASTS} from './data.js'
const im=import.meta.glob('./assets/*.webp',{eager:true,import:'default'})
const img=n=>im[`./assets/${n}.webp`]
const F1=[['clasif','Clasificación'],['habitat','Hábitat'],['alim','Alimentación'],['crec','Crecimiento y reproducción'],['pelig','Peligrosidad'],['avist','Avistamientos'],['cultura','Cómo lo ve la cultura']]
const F2=[['desc','Descripción'],['caza','Método de caza'],['pob','Lo que sabe la población'],['prev','Medidas de prevención']]

export default function Bestiary(){
  return(<div className="scroll">
    {BEASTS.map(b=>(<section key={b.id} className="beast">
      <div className="card page">
        <div className="col head">
          <h2>{b.vo}</h2><h3>{b.es}</h3>
          <img className="main" src={img(b.main)} alt={`${b.vo}, ${b.es}`}/>
        </div>
        <div className="col">
          {F1.map(([k,l])=><p key={k}><i>{l}:</i> {b.f[k]}</p>)}
          <img src={img(b.views)} alt={`${b.vo}: vistas y detalles`}/>
        </div>
      </div>
      <div className="card page">
        <div className="col">
          {F2.map(([k,l])=><div key={k}><i className="lbl">{l}:</i>{b.t[k].map((t,i)=><p key={i}>{t}</p>)}</div>)}
        </div>
        <div className="col mid"><img src={img(b.hab)} alt={`${b.vo} en su hábitat`}/></div>
      </div>
    </section>))}
  </div>)
}
