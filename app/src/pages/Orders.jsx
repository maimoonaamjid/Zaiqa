import {useContext,useEffect,useState} from 'react'
import {Ctx,rs} from '../food'
const STEPS=['Confirmed','Cooking','On the way','Delivered']
export default function Orders(){const {orders,setCart}=useContext(Ctx),[now,setNow]=useState(Date.now())
 useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[])
 return <><h2>Your orders</h2><p>Tracking is a demo until the backend is connected.</p>{orders.map(o=>{const s=Math.min(3,Math.floor((now-o.id)/15000))
  return <div className="panel" key={o.id}><b>Order #{String(o.id).slice(-5)} · {rs(o.total)}</b><p>{o.items.map(i=>`${i.q} × ${i.name}`).join(', ')}</p><div className="track">{STEPS.map((n,i)=><span key={n} className={i<=s?'done':''}>{n}</span>)}</div><button className="ghost" onClick={()=>{setCart(o.items);location.hash='cart'}}>Order again</button></div>})}
  {!orders.length&&<p>No orders yet. <a href="#menu">Order your first dish</a></p>}</>}
