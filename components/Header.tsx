"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "./AppProvider";

export default function Header() {
  const { language, setLanguage, cart, setCartOpen } = useApp();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = [
    ["/", language === "sq" ? "Ballina" : "Home"],
    ["/menu", language === "sq" ? "Menuja" : "Menu"],
    ["/story", language === "sq" ? "Historia" : "Story"],
    ["/gallery", language === "sq" ? "Galeria" : "Gallery"],
    ["/contact", language === "sq" ? "Kontakti" : "Contact"]
  ];

  return <>
    <header className="site-header">
      <Link href="/" className="brand" aria-label="LUMÉ home"><span>LUMÉ</span><small>RESTAURANT</small></Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([href, label]) => <Link key={href} href={href} className={pathname === href ? "active" : ""}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <button className="language-switch" onClick={() => setLanguage(language === "sq" ? "en" : "sq")}>{language === "sq" ? "EN" : "SQ"}</button>
        <button className="icon-button" onClick={() => setCartOpen(true)} aria-label="Open pickup bag"><ShoppingBag size={19}/>{cart.length > 0 && <span>{cart.reduce((s,i)=>s+i.quantity,0)}</span>}</button>
        <Link href="/reserve" className="button button-small desktop-reserve">{language === "sq" ? "Rezervo" : "Reserve"}</Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      </div>
    </header>
    {open && <div className="mobile-menu">
      {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link href="/reserve" className="button" onClick={() => setOpen(false)}>{language === "sq" ? "Rezervo Tavolinën" : "Reserve a Table"}</Link>
      <a href="tel:+38344111222" className="mobile-call"><Phone size={18}/>{language === "sq" ? "Telefono" : "Call us"}</a>
    </div>}
  </>;
}
