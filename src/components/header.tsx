import {Menu} from "./menu";
import {config} from "@/lib/commerce";
import { BasketLinks } from "./basket";
import Link from "next/link";
import { site } from "@/config/site";
export function Header() {
  return <><div className="notice">{config()?"Demo showroom · Separate Shopify selection":site.banner}</div>
    <header className="header"><div className="wrap header-inner">
      <Link href="/" className="logo" aria-label={site.name+" home"}>{site.name}</Link>
      <Menu>{site.navigation.map(x => <Link key={x.href} href={x.href}>{x.label}</Link>)}<Link href="/account">Account</Link>{config()&&<Link href="/store">Shop Shopify</Link>}</Menu>
      <BasketLinks />
    </div></header></>;
}
