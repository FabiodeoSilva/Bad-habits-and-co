"use client";
import {useRef,useState} from "react";
export function Menu({children}:{children:React.ReactNode}){
 const [open,toggle]=useState(false);
 const button=useRef<HTMLButtonElement>(null);
 return <div className="menu" onKeyDown={event=>{
   if(event.key==="Escape"){toggle(false);button.current?.focus()}
 }}>
   <button ref={button} aria-expanded={open} aria-controls="navigation" onClick={()=>toggle(!open)}>Menu</button>
   <nav id="navigation" aria-label="Main navigation" onClick={()=>toggle(false)}>{children}</nav>
 </div>;
}
