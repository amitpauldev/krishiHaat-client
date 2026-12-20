"use client";

import { cn } from "cn";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NavLogo } from "./nav-logo";
import { isNavItemActive, NAV_ITEMS } from "./nav-config";

const MobileSideBar = () => {
	const [isOpen, setIsOpen] = useState(false);
	const pathname = usePathname();

	useEffect(() => {
		if (!isOpen) return;

		const closeOnEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") setIsOpen(false);
		};

		const closeOnClickOutside = (event: MouseEvent) => {
			if (
				event.target instanceof Node &&
				!document
					.getElementById("mobile-navigation-drawer")
					?.contains(event.target)
			) {
				setIsOpen(false);
			}
		};

		document.addEventListener("keydown", closeOnEscape);
		document.addEventListener("click", closeOnClickOutside);
		return () => {
			document.removeEventListener("keydown", closeOnEscape);
			document.removeEventListener("click", closeOnClickOutside);
		};
	}, [isOpen]);

	return (
		<div>
			<button
				type="button"
				aria-label="Open menu"
				aria-expanded={isOpen}
				aria-controls="mobile-navigation-drawer"
				className="inline-flex size-9 items-center justify-center rounded-full text-brand transition-colors outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
				onClick={() => setIsOpen(true)}
			>
				<Menu className="size-5" aria-hidden="true" />
			</button>

			<div
				tabIndex={isOpen ? 0 : -1}
				inert={!isOpen}
				className={cn(
					"absolute inset-0 w-full h-screen z-60 bg-black/40 backdrop-blur-lg ease-in-out duration-300 transition-transform lg:hidden",
					isOpen ? "translate-x-0" : "-translate-x-full",
				)}
				onClick={() => setIsOpen(false)}
			/>

			<aside
				id="mobile-navigation-drawer"
				role="dialog"
				aria-label="Mobile navigation"
				aria-modal={isOpen || undefined}
				aria-hidden={!isOpen}
				inert={!isOpen}
				className={cn(
					"fixed inset-y-0 left-0 z-61 backdrop-blur-2xl flex h-dvh w-[65vw] flex-col overflow-y-auto border-r border-border/70 bg-background/90 shadow-2xl transition-transform duration-400 ease-in-out lg:hidden",
					isOpen ? "translate-x-0" : "-translate-x-full",
				)}
			>
				<div className="flex items-center justify-between border-b border-border/70 px-5 py-5">
					<div onClick={() => setIsOpen(false)}>
						<NavLogo />
					</div>
					<button
						type="button"
						aria-label="Close menu"
						className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
						onClick={() => setIsOpen(false)}
					>
						<X className="size-5" aria-hidden="true" />
					</button>
				</div>

				<nav aria-label="Mobile" className="p-4">
					<ul className="space-y-1.5">
						{NAV_ITEMS.map((item) => {
							const active = isNavItemActive(pathname, item.href);

							return (
								<li key={item.href}>
									<Link
										href={item.href}
										aria-current={active ? "page" : undefined}
										className={cn(
											"flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors",
											active
												? "bg-brand font-semibold text-white shadow-sm"
												: "font-medium text-foreground/75 hover:bg-secondary hover:text-brand",
										)}
										onClick={() => setIsOpen(false)}
									>
										{item.label}
										{item.badge ? (
											<span className="rounded-full bg-harvest/20 px-2 py-1 text-[10px] leading-none font-bold tracking-wide text-amber-700">
												{item.badge}
											</span>
										) : null}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>
			</aside>
		</div>
	);
};

export default MobileSideBar;
