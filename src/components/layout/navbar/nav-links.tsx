"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { isNavItemActive, NAV_ITEMS } from "./nav-config";

export function NavLinks() {
	const pathname = usePathname();

	return (
		<ul className="hidden items-center gap-1 lg:flex">
			{NAV_ITEMS.map((item) => {
				const active = isNavItemActive(pathname, item.href);

				return (
					<li key={item.href}>
						<Link
							href={item.href}
							aria-current={active ? "page" : undefined}
							className={cn(
								"inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
								active
									? "bg-brand font-semibold text-white shadow-sm"
									: "font-medium text-foreground/75 hover:bg-secondary hover:text-brand",
							)}
						>
							{item.label}
							{item.badge ? (
								<span className="rounded-full bg-harvest/20 px-1.5 py-0.5 text-[10px] leading-none font-bold tracking-wide text-amber-700">
									{item.badge}
								</span>
							) : null}
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
