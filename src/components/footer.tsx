import Link from "next/link";
import { site } from "@/config/site";
export function Footer() {
  return <footer className="footer"><div className="wrap footer-grid">
    <div><div className="footer-logo">{site.name}</div><p>{site.tagline}</p></div>
    <div><strong>THE FINE PRINT</strong><p>Demo items and prices are illustrative. Demo carts cannot be checked out.</p><Link href="/shop">BACK TO THE EMPORIUM <span className="diagonal" aria-hidden="true">↗</span></Link></div>
  </div><div className="wrap copyright">© {new Date().getFullYear()} {site.name} <span>{site.footer}</span></div></footer>;
}
