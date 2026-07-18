"use client";
import Image from "next/image";
import { galleryImages } from "@/lib/data";
import { useApp } from "@/components/AppProvider";
export default function Gallery(){const {language}=useApp();return <><section className="page-hero gallery-hero"><div><span className="eyebrow light">{language==='sq'?'GALERIA':'GALLERY'}</span><h1>{language==='sq'?'Shiko atmosferën para se të mbërrish.':'Feel the atmosphere before you arrive.'}</h1></div></section><section className="section"><div className="gallery-full">{[...galleryImages,...galleryImages.slice(0,3)].map((src,i)=><div key={`${src}-${i}`} className={i%4===0?'wide':''}><Image src={src} alt="LUMÉ restaurant gallery" fill sizes="(max-width:768px) 100vw, 50vw"/></div>)}</div></section></>}
