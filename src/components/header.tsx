import Link from "next/link";
import { site } from "@/config/site";
export function Header() {
  return <><div className="notice">A SHOP FOR STAYING IN <span>✳</span> THE GOOD KIND OF BAD HABIT</div>
    <header className="header"><div className="wrap header-inner">
      <Link href="/" className="logo" aria-label="Bad Habits and Co home">BAD HABITS <span>& CO.</span></Link>
      <nav aria-label="Main navigation">{site.navigation.map(x => <Link key={x.href} href={x.href}>{x.label}</Link>)}</nav>
      <Link className="header-button" href="/shop">EXPLORE ↗</Link>
    </div></header></>;
}
