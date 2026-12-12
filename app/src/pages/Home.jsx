import Hero from '../Hero'
import {useContext} from 'react'
import {Ctx,CATS,useMeals} from '../food'
import FoodCard from '../FoodCard'
export default function Home(){const {recipe}=useContext(Ctx),{list}=useMeals('Chicken'),h=list[0]
 return <><Hero/>
  <div className="marquee" aria-hidden="true"><div>{'Burgers ✦ Biryani ✦ Seafood ✦ Desserts ✦ Fresh recipes ✦ '.repeat(4)}</div></div>
  <div className="chips">{CATS.map(c=><a key={c} className="ghost" href="#menu" onClick={()=>sessionStorage.setItem('cat',c)}>{c}</a>)}</div>
  <div className="deal">Use code <b>ZAIQA20</b> for 20% off. Free delivery above Rs 2,000.</div>
  <h2>Popular today</h2><div className="grid">{list.slice(0,8).map(m=><FoodCard key={m.id} m={m}/>)}</div></>}
