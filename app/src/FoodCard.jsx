import {useContext} from 'react'
import {Ctx,rs} from './food'
export const tilt={onPointerMove:e=>{const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;e.currentTarget.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg) scale(1.03)`},onPointerLeave:e=>e.currentTarget.style.transform=''}
export default function FoodCard({m}){const {add,favs,fav,recipe}=useContext(Ctx),on=favs.some(f=>f.id===m.id)
 return <article className="card" {...tilt}><img src={m.img} alt={m.name} loading="lazy"/><button className="heart" aria-label="Save favourite" onClick={()=>fav(m)}>{on?'♥':'♡'}</button>
  <div className="body"><h3>{m.name}</h3><p>{m.cat} · {m.mins} min</p><div className="row"><b>{rs(m.price)}</b><button className="ghost" onClick={()=>recipe(m.id)}>Recipe</button><button className="btn" onClick={()=>add(m)}>Add</button></div></div></article>}
