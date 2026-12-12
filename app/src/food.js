import {createContext,useEffect,useState} from 'react'
export const Ctx=createContext()
export const CATS=['Chicken','Beef','Seafood','Vegetarian','Dessert']
export const rs=n=>'Rs '+n.toLocaleString('en-PK')
export const API='https://www.themealdb.com/api/json/v1/1/'
export function useStore(k,d){const [v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}})
 useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return [v,set]}
export function useMeals(cat){const [s,set]=useState({list:[],load:true})
 useEffect(()=>{let on=true;set({list:[],load:true})
  fetch(API+'filter.php?c='+cat).then(r=>r.json()).then(d=>on&&set({list:d.meals.map(m=>({id:m.idMeal,name:m.strMeal,img:m.strMealThumb,cat,price:350+(m.idMeal%16)*60,mins:20+m.idMeal%5*5}))})).catch(()=>on&&set({list:[],error:true}))
  return()=>{on=false}},[cat]);return s}
