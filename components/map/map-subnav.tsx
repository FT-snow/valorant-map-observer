"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import type { MapSlug } from "@/types/map";

type MapSubnavProps = {
  slug: MapSlug;
};

const suffixes = [
  { href: "", label: "Overview" },
  { href: "/observer", label: "Observer" },
  { href: "/agents", label: "Agents" },
  { href: "/strategy", label: "Strategy" },
];

export function MapSubnav({ slug }: MapSubnavProps) {
  const pathname = usePathname();

  return (
    <nav className="map-subnav" aria-label="Map navigation">
      {suffixes.map((item) => {
        const href = `/maps/${slug}${item.href}`;
        const active = pathname === href;

        return (
          <Link key={href} className={clsx("map-subnav__link", active && "map-subnav__link--active")} href={href}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
