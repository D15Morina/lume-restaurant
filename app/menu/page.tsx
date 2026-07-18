"use client";
import { useState } from "react";
import MenuCard from "@/components/MenuCard";
import SectionHeading from "@/components/SectionHeading";
import { useApp } from "@/components/AppProvider";
import { categories } from "@/lib/data";
export default function MenuPage(){const {language,menu}=useApp();const [active,setActive]=useState('all');const filtered=menu.filter(i=>i.available&&(active==='all'||i.category===active));return <><section className="page-hero menu-hero"><div><span className="eyebrow light">LUMÉ</span><h1>{language==='sq'?'Menuja jonë':'Our menu'}</h1><p>{language==='sq'?'Pjata sezonale, përbërës të freskët dhe shije që respektojnë origjinën e tyre.':'Seasonal dishes, fresh ingredients and flavours that respect their origin.'}</p></div></section><section className="section"><SectionHeading eyebrow={language==='sq'?'ZGJIDH KATEGORINË':'CHOOSE A CATEGORY'} title={language==='sq'?'Nga kuzhina jonë':'From our kitchen'}/><div className="filters"><button className={active==='all'?'active':''} onClick={()=>setActive('all')}>{language==='sq'?'Të gjitha':'All'}</button>{categories.map(c=><button key={c.id} className={active===c.id?'active':''} onClick={()=>setActive(c.id)}>{c.label[language]}</button>)}</div><div className="cards-grid">{filtered.map(i=><MenuCard key={i.id} item={i}/>)}</div></section></>}
