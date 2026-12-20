import { Menu } from "lucide-react";
import { NavLinks } from "./nav-links";
import { NavLogo } from "./nav-logo";
import { UserMenu } from "./user-menu";

export function Navbar() {
	return (
		<header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur-md">
			<nav
				aria-label="Main"
				className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
			>
				<NavLogo />
				<NavLinks />
				<div className="flex items-center gap-2 sm:gap-3">
					<UserMenu />
					<button
						type="button"
						aria-label="Open menu"
						title="Mobile menu coming soon"
						className="inline-flex size-9 items-center justify-center rounded-full text-brand transition-colors outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50 md:hidden"
					>
						<Menu className="size-5" aria-hidden="true" />
					</button>
				</div>
			</nav>
		</header>
	);
}
