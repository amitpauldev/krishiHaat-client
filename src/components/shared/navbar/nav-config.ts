export type NavItem = {
	label: string;
	href: string;
	badge?: string;
};

export const NAV_ITEMS: readonly NavItem[] = [
	{ label: "Home", href: "/" },
	{ label: "Harvest Batches", href: "/batches" },
	{ label: "AI Assistant", href: "/ai-assistant", badge: "AI" },
	{ label: "About", href: "/about" },
];

export function isNavItemActive(pathname: string, href: string): boolean {
	if (href === "/") return pathname === "/";
	return pathname === href || pathname.startsWith(`${href}/`);
}
