"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, telLink } from "@/lib/site";
import Icon from "./Icon";

const links = [["/services/", "Services"], ["/gallery/", "Garden ideas"], ["/about/", "About"], ["/contact/", "Contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="wrap header-row">
        <Link href="/" onClick={() => setOpen(false)} className="logo">
          <Image src="/logo.webp" alt={`${site.name} home`} width={1015} height={399} loading="eager" />
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path.startsWith(href.slice(0, -1)) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a className="btn btn-green" href={telLink}><Icon name="phone" />{site.phoneDisplay}</a>
        </nav>
      </div>
    </header>
  );
}
