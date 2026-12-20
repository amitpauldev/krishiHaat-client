"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
	useEffect,
	useRef,
	useState,
	type ComponentType,
} from "react";
import {
	ArrowLeft,
	ChevronLeft,
	ChevronRight,
	Layers,
	LayoutDashboard,
	LoaderCircle,
	LogOut,
	Menu,
	Package,
	PackagePlus,
	ReceiptText,
	Settings,
	ShoppingBasket,
	Sprout,
	Users,
	X,
	type LucideProps,
} from "lucide-react";
import { toast } from "sonner";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogMedia,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Toaster } from "@/components/ui/sonner";
import { authClient } from "@/lib/authentication/auth-client";
import {
	dashboardPathForRole,
	normalizeRole,
	ROLE_BADGE_STYLES,
	ROLE_LABELS,
	type UserRole,
} from "@/lib/authentication/roles";
import { cn } from "@/lib/utils";

type DashboardMenuItem = {
	label: string;
	href: string;
	icon: ComponentType<LucideProps>;
};

const menuItems: Record<UserRole, DashboardMenuItem[]> = {
	user: [
		{ label: "Overview", href: "/dashboard/user", icon: LayoutDashboard },
		{
			label: "My Orders",
			href: "/dashboard/user/orders",
			icon: ShoppingBasket,
		},
		{
			label: "Payments",
			href: "/dashboard/user/payments",
			icon: ReceiptText,
		},
		{ label: "Update Profile", href: "/dashboard/profile", icon: Settings },
	],
	operator: [
		{ label: "Overview", href: "/dashboard/operator", icon: LayoutDashboard },
		{
			label: "Add Batch",
			href: "/dashboard/operator/add-batch",
			icon: PackagePlus,
		},
		{
			label: "My Batches",
			href: "/dashboard/operator/my-batches",
			icon: Layers,
		},
		{ label: "Update Profile", href: "/dashboard/profile", icon: Settings },
	],
	admin: [
		{ label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
		{ label: "Users", href: "/dashboard/admin/users", icon: Users },
		{ label: "Batches", href: "/dashboard/admin/batches", icon: Package },
		{ label: "Crops", href: "/dashboard/admin/crops", icon: Sprout },
		{
			label: "Transactions",
			href: "/dashboard/admin/transactions",
			icon: ReceiptText,
		},
		{ label: "Update Profile", href: "/dashboard/profile", icon: Settings },
	],
};

function getInitials(name?: string) {
	if (!name) return "?";
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "?";
	const first = parts[0][0];
	const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
	return `${first}${last}`.toUpperCase();
}

function isActiveRoute(pathname: string, href: string) {
	const isExact = href === "/dashboard/profile" || href.split("/").length === 3;

	if (isExact) {
		return pathname === href;
	}

	return pathname === href || pathname.startsWith(`${href}/`);
}

function roleForDashboardNamespace(pathname: string): UserRole | null {
	const match = /^\/dashboard\/(user|operator|admin)(?:\/|$)/.exec(pathname);
	return match ? (match[1] as UserRole) : null;
}

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const pathname = usePathname();
	const router = useRouter();
	const { data: session, isPending } = authClient.useSession();
	const [collapsed, setCollapsed] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const [signOutOpen, setSignOutOpen] = useState(false);
	const [signingOut, setSigningOut] = useState(false);
	const signedOutRef = useRef(false);

	const user = session?.user;
	const role = normalizeRole((user as { role?: unknown } | undefined)?.role);
	const displayName = user?.name?.trim() || "Account";
	const items = menuItems[role];
	const namespaceRole = roleForDashboardNamespace(pathname);
	const roleMismatch = Boolean(
		user && namespaceRole && namespaceRole !== role,
	);
	const activeItem = items.find((item) => isActiveRoute(pathname, item.href));
	const pageTitle = activeItem?.label ?? "Dashboard";

	useEffect(() => {
		if (isPending || signingOut || signedOutRef.current) return;

		if (!user) {
			router.replace(
				`/login?callbackURL=${encodeURIComponent(pathname || "/dashboard")}`,
			);
			return;
		}

		if (roleMismatch) {
			router.replace(dashboardPathForRole(role));
		}
	}, [
		isPending,
		signingOut,
		user,
		roleMismatch,
		role,
		pathname,
		router,
	]);

	useEffect(() => {
		if (!mobileOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setMobileOpen(false);
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [mobileOpen]);

	const handleSignOut = async () => {
		if (signingOut) return;
		setSigningOut(true);

		try {
			const { error } = await authClient.signOut();

			if (error) {
				toast.error("Unable to sign out", {
					description: error.message ?? "Please try again.",
				});
				return;
			}

			signedOutRef.current = true;
			setSignOutOpen(false);
			setMobileOpen(false);
			toast.success("Signed out successfully.");
			router.push("/");
			router.refresh();
		} catch {
			toast.error("Unable to sign out", {
				description: "Please check your connection and try again.",
			});
		} finally {
			setSigningOut(false);
		}
	};

	if (isPending || !user || roleMismatch) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-background">
				<LoaderCircle
					className="size-6 animate-spin text-brand"
					aria-hidden="true"
				/>
				<span className="sr-only">Loading dashboard...</span>
			</div>
		);
	}

	const renderSidebarContent = (expanded: boolean) => (
		<>
			<div
				className={cn(
					"flex h-18 shrink-0 items-center border-b border-sidebar-border",
					expanded ? "justify-between gap-3 px-4" : "justify-center px-2",
				)}
			>
				<Link
					href="/"
					aria-label="KrishiHaat home"
					className="flex min-w-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
					onClick={() => setMobileOpen(false)}
				>
					{expanded ? (
						<Image
							src="/logo.png"
							alt="krishihaat logo"
							width={148}
							height={36}
							priority
							className="h-9 w-auto max-w-full object-contain"
						/>
					) : (
						<Image
							src="/icon.png"
							alt="krishihaat logo"
							width={40}
							height={40}
							priority
							className="size-10 rounded-xl object-contain"
						/>
					)}
				</Link>

				<button
					type="button"
					aria-label="Close mobile menu"
					onClick={() => setMobileOpen(false)}
					className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring lg:hidden"
				>
					<X className="size-5" aria-hidden="true" />
				</button>
			</div>

			<nav
				aria-label="Dashboard navigation"
				className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-3 py-5"
			>
				{expanded ? (
					<p className="px-3 pb-2 text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
						{ROLE_LABELS[role]} workspace
					</p>
				) : null}

				{items.map((item) => {
					const Icon = item.icon;
					const active = isActiveRoute(pathname, item.href);

					return (
						<Link
							key={item.href}
							href={item.href}
							title={expanded ? undefined : item.label}
							aria-current={active ? "page" : undefined}
							onClick={() => setMobileOpen(false)}
							className={cn(
								"relative flex h-11 items-center rounded-xl text-sm font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sidebar-ring",
								expanded ? "gap-3 px-3" : "justify-center px-0",
								active
									? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
									: "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
							)}
						>
							<Icon className="size-5 shrink-0" aria-hidden="true" />
							{expanded ? <span className="truncate">{item.label}</span> : null}
						</Link>
					);
				})}
			</nav>

			<div className="border-t border-sidebar-border p-3">
				<Link
					href="/"
					title={expanded ? undefined : "Back to site"}
					aria-label={expanded ? undefined : "Back to site"}
					onClick={() => setMobileOpen(false)}
					className={cn(
						"flex h-11 items-center rounded-xl text-sm font-semibold text-sidebar-foreground/80 transition-colors duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
						expanded ? "gap-3 px-3" : "justify-center px-0",
					)}
				>
					<ArrowLeft className="size-5 shrink-0" aria-hidden="true" />
					{expanded ? <span>Back to site</span> : null}
				</Link>
				<button
					type="button"
					title={expanded ? undefined : "Sign out"}
					aria-label="Sign out"
					onClick={() => setSignOutOpen(true)}
					className={cn(
						"mt-1 flex h-11 w-full items-center rounded-xl text-sm font-semibold text-destructive transition-colors duration-200 hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
						expanded ? "gap-3 px-3" : "justify-center px-0",
					)}
				>
					<LogOut className="size-5 shrink-0" aria-hidden="true" />
					{expanded ? <span>Sign out</span> : null}
				</button>
			</div>
		</>
	);

	return (
		<div className="min-h-screen bg-background text-foreground">
			<aside
				className={cn(
					"fixed inset-y-0 left-0 z-50 hidden flex-col border-r border-sidebar-border bg-sidebar shadow-sm transition-[width] duration-300 ease-in-out lg:flex",
					collapsed ? "w-20" : "w-72",
				)}
			>
				{renderSidebarContent(!collapsed)}
				<button
					type="button"
					aria-label={
						collapsed
							? "Expand dashboard sidebar"
							: "Collapse dashboard sidebar"
					}
					title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
					onClick={() => setCollapsed((current) => !current)}
					className="absolute top-18 -right-4.5 flex size-9 items-center justify-center rounded-full border border-border bg-card text-brand shadow-md transition-transform duration-200 hover:scale-105 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					{collapsed ? (
						<ChevronRight className="size-4" aria-hidden="true" />
					) : (
						<ChevronLeft className="size-4" aria-hidden="true" />
					)}
				</button>
			</aside>

			<div
				className={cn(
					"transition-[padding] duration-300 ease-in-out",
					collapsed ? "lg:pl-20" : "lg:pl-72",
				)}
			>
				<main className="relative min-h-[calc(100vh-4.5rem)]">
					<header className="sticky top-0 z-40 flex h-18 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md supports-[backdrop-filter]:bg-background/75 sm:px-6 lg:px-8">
						<div className="flex min-w-0 items-center gap-3">
							<button
								type="button"
								aria-label="Open dashboard menu"
								aria-expanded={mobileOpen}
								aria-controls="dashboard-mobile-sidebar"
								onClick={() => setMobileOpen(true)}
								className="flex size-10 shrink-0 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
							>
								<Menu className="size-5" aria-hidden="true" />
							</button>
							<div className="min-w-0">
								<p className="text-[10px] leading-none font-bold tracking-[0.16em] text-brand uppercase">
									KrishiHaat
								</p>
								<p className="mt-1 truncate text-lg leading-tight font-bold tracking-tight text-foreground sm:text-xl">
									{pageTitle}
								</p>
							</div>
						</div>

						<div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
							<div className="hidden min-w-0 text-right md:block">
								<p className="max-w-44 truncate text-sm leading-tight font-semibold text-foreground">
									{displayName}
								</p>
								{user.email ? (
									<p className="mt-0.5 max-w-44 truncate text-xs leading-tight text-muted-foreground">
										{user.email}
									</p>
								) : null}
							</div>
							<span
								className={cn(
									"shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase",
									ROLE_BADGE_STYLES[role],
								)}
							>
								{ROLE_LABELS[role]}
							</span>
							<Link
								href="/dashboard/profile"
								aria-label={`View ${displayName}'s profile`}
								title="View profile"
								className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
							>
								<Avatar className="size-10 ring-2 ring-brand/15 transition-shadow hover:ring-brand/35">
									{user.image ? (
										<AvatarImage
											src={user.image}
											alt={displayName}
											referrerPolicy="no-referrer"
										/>
									) : null}
									<AvatarFallback className="bg-brand text-xs font-bold text-white">
										{getInitials(displayName)}
									</AvatarFallback>
								</Avatar>
							</Link>
						</div>
					</header>

					<div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
						{children}
					</div>
				</main>
			</div>

			{mobileOpen ? (
				<div
					className="fixed inset-0 z-50 lg:hidden"
					role="dialog"
					aria-modal="true"
					aria-label="Dashboard menu"
				>
					<button
						type="button"
						aria-label="Close dashboard menu"
						onClick={() => setMobileOpen(false)}
						className="absolute inset-0 bg-foreground/40 backdrop-blur-[2px]"
					/>
					<aside
						id="dashboard-mobile-sidebar"
						className="absolute inset-y-0 left-0 flex w-[min(18rem,calc(100%-3rem))] flex-col border-r border-sidebar-border bg-sidebar shadow-2xl"
					>
						{renderSidebarContent(true)}
					</aside>
				</div>
			) : null}

			<AlertDialog
				open={signOutOpen}
				onOpenChange={(open) => {
					if (!signingOut) {
						setSignOutOpen(open);
					}
				}}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogMedia className="rounded-full bg-destructive/10 text-destructive">
							<LogOut aria-hidden="true" />
						</AlertDialogMedia>
						<AlertDialogTitle>Sign out of KrishiHaat?</AlertDialogTitle>
						<AlertDialogDescription>
							You will need to sign in again to access your dashboard and
							account details.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel disabled={signingOut}>Cancel</AlertDialogCancel>
						<AlertDialogAction
							variant="destructive"
							disabled={signingOut}
							onClick={handleSignOut}
							className="min-w-28 bg-destructive text-white hover:bg-destructive/90"
						>
							{signingOut ? (
								<>
									<LoaderCircle
										className="size-4 animate-spin"
										aria-hidden="true"
									/>
									Signing out...
								</>
							) : (
								<>
									<LogOut className="size-4" aria-hidden="true" />
									Sign out
								</>
							)}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>

			<Toaster position="top-center" richColors closeButton />
		</div>
	);
}
