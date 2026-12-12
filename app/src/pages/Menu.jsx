import {useContext,useState} from 'react'
import {Ctx,CATS,useMeals} from '../food'
import FoodCard from '../FoodCard'
export default function Menu({saved}){const {favs}=useContext(Ctx),[cat,setCat]=useState(()=>sessionStorage.getItem('cat')||'Chicken'),[q,setQ]=useState(''),[sort,setSort]=useState(''),[max,setMax]=useState(1300)
 const d=useMeals(cat),list=(saved?favs:d.list).filter(m=>m.name.toLowerCase().includes(q.toLowerCase())&&m.price<=max).sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:sort==='fast'?a.mins-b.mins:0)
 return <><h2>{saved?'Your favourites':'Menu'}</h2>{!saved&&<div className="chips">{CATS.map(c=><button key={c} className={c===cat?'btn':'ghost'} onClick={()=>setCat(c)}>{c}</button>)}</div>}
  <div className="chips"><input placeholder="Search dishes" value={q} onChange={e=>setQ(e.target.value)}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="fast">Fastest</option></select><label>Up to Rs {max} <input type="range" min="350" max="1300" step="50" value={max} onChange={e=>setMax(+e.target.value)}/></label></div>
  {d.load&&!saved&&<p>Loading dishes…</p>}{d.error&&!saved&&<p className="err">Dishes did not load. Check your internet and refresh.</p>}
  <div className="grid">{list.map(m=><FoodCard key={m.id} m={m}/>)}</div>{!list.length&&!d.load&&<p>No dishes to show. {saved?'Tap ♡ on a dish to save it.':'Try another search or price.'}</p>}</>}
