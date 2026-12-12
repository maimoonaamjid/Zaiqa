import {useEffect,useState} from 'react'
import {API} from './food'
const DISHES=['burger','pizza']
export default function Stage({open}){const [data,setData]=useState({}),[i,setI]=useState(0),[noPng,setNo]=useState({})
 useEffect(()=>{DISHES.forEach(k=>fetch(API+'search.php?s='+k).then(r=>r.json()).then(d=>d.meals&&setData(o=>({...o,[k]:d.meals[0]}))).catch(()=>{}))},[])
 useEffect(()=>{const t=setTimeout(()=>setI((i+1)%2),5000);return()=>clearTimeout(t)},[i])
 return <div className="stage">{DISHES.map((k,n)=>{const m=data[k],src=noPng[k]?m?.strMealThumb:`/food/${k}.png`
   return <button key={k} className={`dish ${k} ${n===i?'front':'back'} ${noPng[k]?'photo':'cut'}`} aria-label={'Show '+k} onClick={()=>n!==i?setI(n):m&&open(m.idMeal)}>{src&&<img src={src} alt={m?.strMeal||k} onError={()=>setNo(o=>({...o,[k]:true}))}/>}</button>})}
  <div className="switch">{DISHES.map((k,n)=><button key={k} className={n===i?'on':''} onClick={()=>setI(n)}>{k}</button>)}</div></div>}
