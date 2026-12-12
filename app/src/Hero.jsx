import {useContext,useEffect,useState} from 'react'
import {API,Ctx,rs} from './food'
import {Burger,Pizza,Fries,Donut,Drink,Chilli,Leaf,Tomato} from './art'
const DISHES=['burger','pizza','biryani','lasagne','cake','sushi']
const LINES=['Good food, delivered hot.','Cheesy pizza, on its way.','Biryani that feels like home.','Save room for dessert.']
const meal=h=>h<5?'Late night cravings?':h<12?'Good morning, breakfast time':h<17?'Good afternoon, lunch time':h<21?'Good evening, snack time':'Dinner is calling'
export default function Hero(){const {add,recipe}=useContext(Ctx),[list,setList]=useState([]),[i,setI]=useState(0),[tick,setTick]=useState(0),[bad,setBad]=useState({}),[hold,setHold]=useState(false)
 useEffect(()=>{Promise.all(DISHES.map(k=>fetch(API+'search.php?s='+k).then(r=>r.json()).then(d=>({k,m:d.meals?.[0]})).catch(()=>({k})))).then(a=>setList(a.filter(x=>x.m)))},[])
 useEffect(()=>{const t=setInterval(()=>setTick(x=>x+1),1000);return()=>clearInterval(t)},[])
 useEffect(()=>{if(hold||list.length<2)return;const t=setTimeout(()=>setI((i+1)%list.length),5000);return()=>clearTimeout(t)},[i,list,hold])
 const cur=list[i],m=cur?.m,dish=m&&{id:m.idMeal,name:m.strMeal,img:m.strMealThumb,cat:m.strCategory,price:350+(m.idMeal%16)*60,mins:20+m.idMeal%5*5},now=new Date(),line=Math.floor(tick/4)%LINES.length
 return <section className="ghero lux" onPointerEnter={()=>setHold(true)} onPointerLeave={()=>setHold(false)}><i className="orb o1"/><i className="orb o2"/><i className="orb o3"/>
  <div className="glass pane">{[Burger,Pizza,Fries,Donut,Drink,Chilli,Leaf,Tomato].map((V,n)=>n?<V key={n} className={'veg v'+n}/>:<span key={n} className="veg v0"><V/></span>)}
   <div className="copy"><span className="glass clock">{meal(now.getHours())} · {now.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'})}</span>
    <h1 key={line}>{LINES[line]}</h1><p>Order your favourites or cook them with our step by step recipes.</p><a className="btn" href="#menu">Order now</a> <a className="clear" href="#menu">See menu</a>
    {dish&&<div className="glass order"><div><b>{dish.name}</b><small>{rs(dish.price)} · {dish.mins} min</small></div><button className="clear" onClick={()=>recipe(dish.id)}>Recipe</button><button className="btn" onClick={()=>add(dish)}>Add to cart</button></div>}</div>
   <div className="show"><div className="ring"/>{dish&&<img key={cur.k} className={bad[cur.k]?'main photo':'main'} src={bad[cur.k]?dish.img:`/food/${cur.k}.png`} alt={dish.name} onError={()=>setBad(b=>({...b,[cur.k]:true}))}/>}</div>
   <div className="thumbs">{list.map((x,n)=><button key={x.k} className={'glass'+(n===i?' on':'')} onClick={()=>setI(n)}><img src={x.m.strMealThumb} alt=""/>{x.k}</button>)}</div></div></section>}
