import { Menu } from "lucide-react";
import { NavLinks } from "./nav-links";
import { NavLogo } from "./nav-logo";
import { UserMenu } from "./user-menu";
import MobileSideBar from "./mobile-sidebar";

export function Navbar() {
	return (
		<header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur-md">
			<nav
				aria-label="Main"
				className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
			>
				<div className="flex items-center gap-2 sm:gap-3">
					<MobileSideBar />
					<NavLogo />
				</div>
				<NavLinks />
				<div className="flex items-center gap-2 sm:gap-3">
					<UserMenu />
				</div>
			</nav>
		</header>
	);
}
