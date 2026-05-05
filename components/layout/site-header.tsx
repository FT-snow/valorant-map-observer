"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const navigation = [
  { href: "/", label: "Index" },
  { href: "/maps", label: "Maps" },
  { href: "/maps/haven/observer", label: "Observer" },
  { href: "/maps/haven/strategy", label: "Strategy" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-brand" href="/">
          <span className="site-brand__kicker">VALORANT</span>
          <span className="site-brand__name">Map Observer</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {navigation.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link key={item.href} className={clsx("site-nav__link", active && "site-nav__link--active")} href={item.href}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-status">
          <span>Ranked archive</span>
          <strong>Haven / Bind live</strong>
        </div>
      </div>
    </header>
  );
}
