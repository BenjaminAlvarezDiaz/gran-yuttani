import {useState,useEffect} from 'react'
import {WORDS} from './data.js'

const PER=8
const E=[...WORDS].sort((a,b)=>a[0].localeCompare(b[0],'es'))
const L=w=>w[0].normalize('NFD')[0].toUpperCase()
const PAGES=Array.from({length:Math.ceil(E.length/PER)},(_,i)=>E.slice(i*PER,i*PER+PER))
const useWide=()=>{
  const q='(min-width:900px)'
  const [w,setW]=useState(()=>matchMedia(q).matches)
  useEffect(()=>{const m=matchMedia(q),f=()=>setW(m.matches);m.addEventListener('change',f);return()=>m.removeEventListener('change',f)},[])
  return w
}

function Page({i,cls}){
  const items=PAGES[i]
  if(!items)return <div className={`card pg ${cls}`}/>
  const prev=i?PAGES[i-1][PER-1]:null
  return(<div className={`card pg ${cls}`}>
    <ul>{items.map((e,k)=>{
      const p=k?items[k-1]:prev, first=!p||L(p[0])!==L(e[0])
      return <li key={e[0]+e[1]}>
        {first&&<div className="letter">{L(e[0])}</div>}
        <b>{e[0]}</b> <span className="dots"/> <em>{e[1]}</em>{e[2]&&<small>{e[2]}</small>}
      </li>})}
    </ul>
    <div className="num">{i+1}</div>
  </div>)
}

export default function Dictionary(){
  const wide=useWide()
  const [p,setP]=useState(0)
  const cur=wide?p-(p%2):p, step=wide?2:1
  const go=d=>setP(Math.max(0,Math.min(PAGES.length-1,cur+d*step)))
  const last=Math.min(cur+step,PAGES.length)
  return(<div className="dict">
    <h1>Diccionario · Español – Vordari moderno</h1>
    <div className="book">
      <Page i={cur} cls="l"/>
      {wide&&<Page i={cur+1} cls="r"/>}
    </div>
    <div className="pager">
      <button onClick={()=>go(-1)} disabled={cur===0}>‹ Anterior</button>
      <span>{wide&&cur+2<=PAGES.length?`${cur+1}–${cur+2}`:cur+1} / {PAGES.length}</span>
      <button onClick={()=>go(1)} disabled={last>=PAGES.length}>Siguiente ›</button>
    </div>
  </div>)
}
