import {useState,useEffect} from 'react'
import MapScreen from './MapScreen.jsx'
import Bestiary from './Bestiary.jsx'
import Dictionary from './Dictionary.jsx'
import icMap from './assets/ic-map.png'
import icBeast from './assets/ic-beast.png'
import icBook from './assets/ic-book.png'

const TABS=[['map','Mapa',icMap],['beast','Bestiario',icBeast],['dict','Diccionario',icBook]]
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}

export default function App(){
  const [s,setS]=useState('map')
  const [seen,setSeen]=useState(()=>get('yt-seen',[]))
  const [done,setDone]=useState(()=>get('yt-done',false))
  const [hint,setHint]=useState(true)

  useEffect(()=>{
    if(!seen.includes(s)){const n=[...seen,s];setSeen(n);set('yt-seen',n)}
  },[s])
  useEffect(()=>{
    if(seen.length>=3&&!done){
      setDone(true);set('yt-done',true)
      new Audio(import.meta.env.BASE_URL+'audio/easter-egg.mp3').play().catch(()=>{})
    }
  },[seen,done])
  useEffect(()=>{const t=setTimeout(()=>setHint(false),5000);return()=>clearTimeout(t)},[])

  return(<>
    <main>
      {s==='map'&&<MapScreen/>}
      {s==='beast'&&<Bestiary/>}
      {s==='dict'&&<Dictionary/>}
    </main>
    {!done&&<>
      {hint&&<div className="egg-hint" role="status">Mira todas las páginas y desbloqueame</div>}
      <div className="egg" aria-label="Progreso del secreto">{Math.min(seen.length,3)}/3</div>
    </>}
    <nav className="nav"><div className="navin">
      {TABS.map(([id,label,ic])=>(
        <button key={id} className={'tab'+(s===id?' on':'')} aria-label={label} aria-current={s===id} onClick={()=>setS(id)}>
          <span style={{WebkitMaskImage:`url(${ic})`,maskImage:`url(${ic})`}}/>
        </button>))}
    </div></nav>
  </>)
}
