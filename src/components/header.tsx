import Link from "next/link";
import { site } from "@/config/site";
export function Header() {
  return <><div className="notice">{site.banner}</div>
    <header className="header"><div className="wrap header-inner">
      <Link href="/" className="logo" aria-label={site.name+" home"}>{site.name}</Link>
      <nav aria-label="Main navigation">{site.navigation.map(x => <Link key={x.href} href={x.href}>{x.label}</Link>)}</nav>
      <Link className="header-button" href="/shop">EXPLORE ↗</Link>
    </div></header></>;
}
