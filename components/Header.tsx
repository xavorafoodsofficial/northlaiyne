"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home", match: ["/", ""] },
  { href: "/landing/", label: "Product", match: ["/landing"] },
  { href: "/privacy/", label: "Privacy", match: ["/privacy", "/privacy-policy"] },
  { href: "/terms/", label: "Terms", match: ["/terms", "/terms-of-use"] },
];

function normalize(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

export function Mark() {
  return <img className="mark" src="/logo.jpg" alt="" width={40} height={40} />;
}

export function Header() {
  const path = normalize(usePathname() || "/");
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          <Mark />
          <span>{site.productName}</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.match.includes(path) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
