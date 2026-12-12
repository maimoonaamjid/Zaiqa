import {Logo} from './art'
import {useEffect,useState} from 'react'
import {Ctx,useStore} from './food'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import About from './pages/About'
import Recipe from './Recipe'
const read=()=>location.hash.slice(1)||'home'
export default function App(){const [page,setPage]=useState(read),[cart,setCart]=useStore('zCart',[]),[favs,setFavs]=useStore('zFavs',[]),[orders,setOrders]=useStore('zOrders',[]),[dark,setDark]=useStore('zDark',false),[rid,recipe]=useState(null),[msg,setMsg]=useState('')
 useEffect(()=>{const f=()=>{setPage(read());scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light'},[dark])
 useEffect(()=>{const t=setTimeout(()=>setMsg(''),1800);return()=>clearTimeout(t)},[msg])
 const add=m=>{setCart(c=>c.some(i=>i.id===m.id)?c.map(i=>i.id===m.id?{...i,q:i.q+1}:i):[...c,{...m,q:1}]);setMsg(m.name+' added to cart')}
 const qty=(id,n)=>setCart(c=>c.map(i=>i.id===id?{...i,q:i.q+n}:i).filter(i=>i.q>0))
 const fav=m=>setFavs(f=>f.some(x=>x.id===m.id)?f.filter(x=>x.id!==m.id):[...f,m])
 const pages={home:<Home/>,menu:<Menu key="m"/>,favourites:<Menu key="f" saved/>,cart:<Checkout/>,orders:<Orders/>,team:<About/>}
 return <Ctx.Provider value={{cart,setCart,qty,add,favs,fav,orders,setOrders,recipe}}>
  <header><a className="logo" href="#home" aria-label="Zaiqa home"><Logo/></a><nav>{Object.keys(pages).map(p=><a key={p} href={'#'+p} className={p===page?'on':''}>{p}{p==='cart'&&` (${cart.reduce((s,i)=>s+i.q,0)})`}</a>)}</nav><button className="ghost" onClick={()=>setDark(!dark)}>{dark?'☀️ Light':'🌙 Dark'}</button></header>
  <main>{pages[page]||pages.home}</main><footer>Zaiqa · Web Technologies, BSE-5B · Recipes and photos from TheMealDB</footer>
  {rid&&<Recipe key={rid} id={rid} close={()=>recipe(null)}/>}{msg&&<div className="toast" role="status">{msg}</div>}</Ctx.Provider>}
