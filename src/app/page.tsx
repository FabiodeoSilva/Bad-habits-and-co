import { site } from "@/config/site";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { products, departments } from "@/lib/catalog";
export default function Home() {
  return <main id="main">
    <section className="hero"><div className="wrap hero-grid">
      <div className="hero-copy"><span className="eyebrow">✳ PURVEYORS OF EXCELLENT DISTRACTIONS</span>
        <h1>STAY IN.<br /><em>GO</em> ALL OUT<span className="dot">.</span></h1>
        <p>Pool tables. Arcade machines. Ridiculously good ideas for the room nobody else gets to decorate.</p>
        <div className="hero-actions"><Link className="btn yellow-btn" href="/shop">ENTER THE EMPORIUM ↗</Link><a href="#departments" className="underlink">TAKE THE TOUR ↓</a></div>
        <small>{site.tagline}</small>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-circle"/><div className="machine"><div className="machine-title">THE GOOD<br/>STUFF</div><div className="machine-screen"><span>INSERT<br/>FREE TIME</span><b>★</b></div><div className="machine-buttons">● ● ●</div><strong>{site.name}</strong></div>
        <div className="floating-ticket">FUN IS A<br/><b>SERIOUS BUSINESS.</b></div><span className="sparkle">✳</span>
      </div>
    </div><div className="ticker"><div className="wrap">NO DRESS CODE <span>✳</span> NO EARLY NIGHTS <span>✳</span> YOU’VE BEEN RESPONSIBLE LONG ENOUGH</div></div></section>
    <section className="section" id="departments"><div className="wrap"><span className="eyebrow">01 / PICK YOUR POISON</span><div className="section-title"><h2>A FEW GOOD<br/><em>{site.heading}</em></h2><p>No sensible purchases required.</p></div>
      <div className="department-grid">{departments.map((d,i)=><Link key={d.id} href={"/rooms/"+d.id} className={"department dep-"+(i%3)}><span className="eyebrow">0{i+1} / DEPARTMENT</span><span className="department-mark" aria-hidden="true">{d.mark}</span><div className="department-caption"><h3>{d.name}</h3><p>{d.line}</p><b>↗</b></div></Link>)}</div></div></section>
    <section className="section spotlight"><div className="wrap"><span className="eyebrow">02 / EXCELLENT DISTRACTIONS</span><div className="section-title"><h2>CURRENTLY<br/><em>CAUSING TROUBLE.</em></h2><Link className="underlink" href="/shop">SEE THE LOT ↗</Link></div>
      <div className="product-grid">{products.filter(p=>["ledger-8ft-slate-pool-table","lanternfish-upright-arcade","velvet-row-recliner-pair","hushmere-turntable"].includes(p.slug)).map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div>
      <p className="demo-note">DEMO ONLY: These are illustrative concepts, not purchasable listings.</p></div></section>
    <section className="closing"><div className="wrap closing-grid"><span aria-hidden="true">✳</span><div><span className="eyebrow">A FRIENDLY REMINDER</span><h2>GROWING UP IS MANDATORY.<br/><em>GETTING BORING IS NOT.</em></h2><Link href="/shop" className="btn dark-btn">FIND SOMETHING FUN ↗</Link></div></div></section>
  </main>;
}
