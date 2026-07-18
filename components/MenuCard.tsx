"use client";
import Image from "next/image";
import { Leaf, Plus } from "lucide-react";
import { MenuItem } from "@/lib/data";
import { useApp } from "./AppProvider";
export default function MenuCard({item}:{item:MenuItem}){const {language,addToCart}=useApp();return <article className="menu-card"><div className="menu-card-image"><Image src={item.image} alt={item.name[language]} fill sizes="(max-width: 768px) 100vw, 33vw"/>{item.vegetarian&&<span className="veg"><Leaf size={14}/>{language==='sq'?'Vegjetariane':'Vegetarian'}</span>}</div><div className="menu-card-body"><div><h3>{item.name[language]}</h3><p>{item.description[language]}</p></div><div className="menu-card-footer"><strong>€{item.price.toFixed(2)}</strong><button onClick={()=>addToCart(item)}><Plus size={17}/>{language==='sq'?'Merr me vete':'Pickup'}</button></div></div></article>}
