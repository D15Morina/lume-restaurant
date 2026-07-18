"use client";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { useApp } from "./AppProvider";

export default function Footer(){
 const {language}=useApp();
 return <footer className="footer">
  <div className="footer-grid">
   <div><div className="brand footer-brand"><span>LUMÉ</span><small>RESTAURANT</small></div><p>{language==='sq'?'Shije që mbetet. Momente që kujtohen.':'Flavour that stays. Moments to remember.'}</p></div>
   <div><h4>{language==='sq'?'Eksploro':'Explore'}</h4><Link href="/menu">{language==='sq'?'Menuja':'Menu'}</Link><Link href="/story">{language==='sq'?'Historia':'Story'}</Link><Link href="/gallery">{language==='sq'?'Galeria':'Gallery'}</Link><Link href="/reserve">{language==='sq'?'Rezervo':'Reserve'}</Link></div>
   <div><h4>{language==='sq'?'Na gjeni':'Find us'}</h4><a href="https://maps.google.com" target="_blank"><MapPin size={16}/>Rr. Bulevardi i Pavarësisë, Gjilan</a><a href="tel:+38344111222"><Phone size={16}/>+383 44 111 222</a><a href="#"><span aria-hidden="true">◎</span>@lume.restaurant</a></div>
   <div><h4>{language==='sq'?'Orari':'Opening hours'}</h4><p>{language==='sq'?'Hënë – Enjte':'Monday – Thursday'}<br/>11:00 – 23:00</p><p>{language==='sq'?'Premte – Diel':'Friday – Sunday'}<br/>11:00 – 00:00</p></div>
  </div>
  <div className="footer-bottom"><span>© 2026 LUMÉ Restaurant Demo</span><Link href="/admin">Admin</Link></div>
 </footer>
}
