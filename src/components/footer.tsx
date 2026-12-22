import Link from "next/link";
import { site } from "@/config/site";
export function Footer() {
  return <footer className="footer"><div className="wrap footer-grid">
    <div><div className="footer-logo">BAD HABITS<br />& CO.</div><p>{site.tagline}</p></div>
    <div><strong>THE FINE PRINT</strong><p>Demo showroom only. Illustrative products; no verified prices, inventory or specifications. Checkout and orders are disabled.</p><Link href="/shop">BACK TO THE EMPORIUM ↗</Link></div>
  </div><div className="wrap copyright">© {new Date().getFullYear()} BAD HABITS & CO. <span>GOOD TASTE. QUESTIONABLE IMPULSE CONTROL.</span></div></footer>;
}
