"use client";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { useApp } from "./AppProvider";

export default function PickupDrawer(){
 const {language,cart,cartOpen,setCartOpen,changeQuantity,clearCart}=useApp();
 const [success,setSuccess]=useState(false);
 const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const form=new FormData(e.currentTarget);
  const requests=JSON.parse(localStorage.getItem('lume-pickups')||'[]');
  requests.unshift({id:crypto.randomUUID(),name:form.get('name'),phone:form.get('phone'),time:form.get('time'),items:cart,total,status:'pending',createdAt:new Date().toISOString()});
  localStorage.setItem('lume-pickups',JSON.stringify(requests));
  clearCart(); setSuccess(true); e.currentTarget.reset();
 }
 if(!cartOpen) return null;
 return <div className="drawer-backdrop" onMouseDown={()=>setCartOpen(false)}>
  <aside className="drawer" onMouseDown={e=>e.stopPropagation()}>
   <div className="drawer-header"><div><span className="eyebrow">{language==='sq'?'MERR ME VETE':'PICKUP'}</span><h2>{language==='sq'?'Porosia juaj':'Your order'}</h2></div><button className="icon-button" onClick={()=>setCartOpen(false)}><X/></button></div>
   {success ? <div className="success-panel"><ShoppingBag size={40}/><h3>{language==='sq'?'Kërkesa u dërgua':'Request sent'}</h3><p>{language==='sq'?'Restoranti do t’ju kontaktojë për konfirmim.':'The restaurant will contact you to confirm.'}</p><button className="button" onClick={()=>{setSuccess(false);setCartOpen(false)}}>{language==='sq'?'Mbyll':'Close'}</button></div> : <>
   <div className="cart-items">{cart.length===0?<p>{language==='sq'?'Nuk keni shtuar ende asnjë pjatë.':'Your pickup bag is empty.'}</p>:cart.map(item=><div className="cart-item" key={item.id}><img src={item.image} alt=""/><div><strong>{item.name[language]}</strong><span>€{item.price.toFixed(2)}</span><div className="qty"><button onClick={()=>changeQuantity(item.id,-1)}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={()=>changeQuantity(item.id,1)}><Plus size={14}/></button></div></div></div>)}</div>
   {cart.length>0&&<form className="pickup-form" onSubmit={submit}><div className="total"><span>Total</span><strong>€{total.toFixed(2)}</strong></div><input name="name" required placeholder={language==='sq'?'Emri dhe mbiemri':'Full name'}/><input name="phone" required placeholder={language==='sq'?'Numri i telefonit':'Phone number'}/><input name="time" required type="time"/><button className="button" type="submit">{language==='sq'?'Dërgo kërkesën':'Send pickup request'}</button><small>{language==='sq'?'Pagesa bëhet në restorant. Kërkesa konfirmohet me telefon.':'Payment is made at the restaurant. The request is confirmed by phone.'}</small></form>}</>}
  </aside>
 </div>
}
