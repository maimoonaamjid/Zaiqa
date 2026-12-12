import {useEffect,useState} from 'react'
import {API} from './food'
export default function Recipe({id,close}){const [m,setM]=useState(),[bad,setBad]=useState(false),[done,setDone]=useState([])
 useEffect(()=>{fetch(API+'lookup.php?i='+id).then(r=>r.json()).then(d=>setM(d.meals[0])).catch(()=>setBad(true))},[id])
 const ing=m?Array.from({length:20},(_,i)=>[m['strIngredient'+(i+1)],m['strMeasure'+(i+1)]]).filter(x=>x[0]?.trim()):[]
 return <div className="modal" onClick={close}><div className="panel" onClick={e=>e.stopPropagation()}><button className="ghost" onClick={close}>Close</button>
  {bad?<p>Recipe did not load. Check your internet.</p>:!m?<p>Loading recipe…</p>:<><h2>{m.strMeal}</h2><img src={m.strMealThumb} alt={m.strMeal}/><h3>Ingredients</h3>{ing.map(([n,q],i)=><label className="row" key={i}><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(done.includes(i)?done.filter(x=>x!==i):[...done,i])}/>{q} {n}</label>)}<h3>Method</h3><p className="pre">{m.strInstructions}</p>{m.strYoutube&&<a className="btn" target="_blank" rel="noopener" href={m.strYoutube}>Watch video</a>}</>}</div></div>}
