import {useContext,useState} from 'react'
import {Ctx,rs} from '../food'
export default function Checkout(){const {cart,qty,setCart,orders,setOrders}=useContext(Ctx),[f,setF]=useState({name:'',phone:'',address:'',pay:'Cash on delivery'}),[code,setCode]=useState(''),[tried,setT]=useState(false)
 const sub=cart.reduce((s,i)=>s+i.price*i.q,0),off=code.trim().toUpperCase()==='ZAIQA20'?Math.round(sub*.2):0,fee=sub>=2000?0:150,total=sub-off+fee
 const err={name:/^[A-Za-z ]{3,}$/.test(f.name.trim())?'':'Enter at least 3 letters.',phone:/^03\d{2}-?\d{7}$/.test(f.phone)?'':'Use the format 0300-1234567.',address:f.address.trim().length>=10?'':'Enter your full address.'}
 const place=e=>{e.preventDefault();setT(true);if(Object.values(err).some(Boolean))return;setOrders([{id:Date.now(),items:cart,total},...orders]);setCart([]);location.hash='orders'}
 if(!cart.length)return <p>Your cart is empty. <a href="#menu">Browse the menu</a></p>
 return <div className="split"><div className="panel"><h2>Your cart</h2>{cart.map(i=><div className="row line" key={i.id}><img src={i.img} alt=""/><span>{i.name}<br/>{rs(i.price*i.q)}</span><button className="ghost" aria-label="Less" onClick={()=>qty(i.id,-1)}>−</button>{i.q}<button className="ghost" aria-label="More" onClick={()=>qty(i.id,1)}>+</button></div>)}</div>
  <form className="panel" onSubmit={place} noValidate><h2>Delivery details</h2>{Object.keys(err).map(k=><label key={k}>{k[0].toUpperCase()+k.slice(1)}<input value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>{tried&&<small className="err">{err[k]}</small>}</label>)}
  <select value={f.pay} onChange={e=>setF({...f,pay:e.target.value})}><option>Cash on delivery</option><option>Card on delivery</option></select><label>Promo code<input value={code} onChange={e=>setCode(e.target.value)}/></label>
  <p>Subtotal {rs(sub)}<br/>Discount {rs(off)}<br/>Delivery {rs(fee)}</p><h3>Total {rs(total)}</h3><button className="btn">Place order</button></form></div>}
