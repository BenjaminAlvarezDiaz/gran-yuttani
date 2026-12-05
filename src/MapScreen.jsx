import {useState,useRef,useEffect} from 'react'
import {TransformWrapper,TransformComponent,useControls} from 'react-zoom-pan-pinch'
import {LOCS,MAP_W,MAP_H} from './data.js'
import map from './assets/map.webp'

function Tools(){
  const {zoomIn,zoomOut}=useControls()
  const [open,setOpen]=useState(true)
  return(<div className="tools">
    {open&&<>
      <button aria-label="Acercar" onClick={()=>zoomIn(0.6)}>+</button>
      <button aria-label="Alejar" onClick={()=>zoomOut(0.6)}>−</button>
    </>}
    <button aria-label={open?'Cerrar barra':'Abrir barra'} onClick={()=>setOpen(!open)}>{open?'›':'‹'}</button>
  </div>)
}

export default function MapScreen(){
  const [sel,setSel]=useState(null)
  const down=useRef([0,0])
  useEffect(()=>{
    const k=e=>e.key==='Escape'&&setSel(null)
    addEventListener('keydown',k);return()=>removeEventListener('keydown',k)
  },[])
  const tap=(e,l)=>{
    if(Math.hypot(e.clientX-down.current[0],e.clientY-down.current[1])<8)setSel(l)
  }
  return(<div className="mapwrap">
    <TransformWrapper minScale={1} maxScale={6} centerOnInit limitToBounds doubleClick={{disabled:true}} wheel={{step:0.12}}>
      <Tools/>
      <TransformComponent wrapperStyle={{width:'100%',height:'100%'}} contentStyle={{height:'100%'}}>
        <div className="mapbox" style={{aspectRatio:`${MAP_W}/${MAP_H}`}}>
          <img src={map} alt="Mapa de Gran Yüttani" draggable={false}/>
          {LOCS.map(l=>(
            <button key={l.id} className="spot" aria-label={l.es}
              style={{left:l.x/MAP_W*100+'%',top:l.y/MAP_H*100+'%'}}
              onPointerDown={e=>down.current=[e.clientX,e.clientY]}
              onClick={e=>tap(e,l)}/>))}
        </div>
      </TransformComponent>
    </TransformWrapper>
    {sel&&<div className="overlay" onClick={()=>setSel(null)}>
      <article className="card loc" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}>
        <h2>{sel.vo}</h2><h3>{sel.es}</h3><p>{sel.d}</p>
      </article>
    </div>}
  </div>)
}
