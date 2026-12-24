"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/authentication/auth-client";
import {
	dashboardPathForRole,
	normalizeRole,
	ROLE_BADGE_STYLES,
	ROLE_LABELS,
} from "@/lib/authentication/roles";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "?";
	const first = parts[0][0];
	const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
	return `${first}${last}`.toUpperCase();
}

export function UserMenu() {
	const router = useRouter();
	const { data: session, isPending } = authClient.useSession();
	const [signingOut, setSigningOut] = useState(false);

	if (isPending) {
		return (
			<div className="flex items-center gap-1">
				<div
					aria-hidden="true"
					className="size-9 mr-5 animate-pulse rounded-full bg-brand/90 ring-2 ring-brand/15 transition-shadow"
				/>
			</div>
		);
	}

	const user = session?.user;

	if (!user) {
		return (
			<div className="flex items-center gap-1 sm:gap-2">
				<Link
					href="/login"
					className="rounded-full px-3 py-2 text-sm font-semibold text-brand transition-colors outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
				>
					Login
				</Link>
				<Link
					href="/register"
					className="inline-flex h-9 items-center rounded-full bg-harvest px-4 text-sm font-semibold text-[#252d26] shadow-sm transition-colors outline-none hover:bg-harvest/90 focus-visible:ring-3 focus-visible:ring-harvest/50 sm:px-5"
				>
					Register
				</Link>
			</div>
		);
	}

	const role = normalizeRole((user as { role?: unknown }).role);
	const displayName = user.name?.trim() || "Account";
	const dashboardHref = dashboardPathForRole(role);

	const handleSignOut = async () => {
		if (signingOut) return;
		setSigningOut(true);
		try {
			await authClient.signOut();
			router.push("/");
			router.refresh();
		} finally {
			setSigningOut(false);
		}
	};

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={`Open account menu for ${displayName}`}
				className="group flex items-center gap-1 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
			>
				<Avatar className="size-9 ring-2 ring-brand/15 transition-shadow group-hover:ring-brand/35">
					{user.image ? (
						<AvatarImage
							src={user.image}
							alt={displayName}
							referrerPolicy="no-referrer"
						/>
					) : null}
					<AvatarFallback className="bg-brand text-xs font-semibold text-white">
						{getInitials(displayName)}
					</AvatarFallback>
				</Avatar>
				<ChevronDown
					aria-hidden="true"
					className="size-4 text-muted-foreground transition-transform group-data-[popup-open]:rotate-180"
				/>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" sideOffset={10} className="w-64 p-1.5">
				<div className="flex flex-col gap-1 px-2 py-2">
					<div className="flex items-center gap-2">
						<span className="truncate text-sm font-semibold">
							{displayName}
						</span>
						<span
							className={cn(
								"shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase",
								ROLE_BADGE_STYLES[role],
							)}
						>
							{ROLE_LABELS[role]}
						</span>
					</div>
					<span className="truncate text-xs text-muted-foreground">
						{user.email}
					</span>
				</div>
				<DropdownMenuSeparator />
				<DropdownMenuItem
					render={<Link href={dashboardHref} />}
					className="gap-2 px-2 py-2  cursor-pointer"
				>
					<LayoutDashboard aria-hidden="true" />
					Dashboard
				</DropdownMenuItem>
				<DropdownMenuItem
					render={<Link href="/dashboard/profile" />}
					className="gap-2 px-2 py-2 cursor-pointer"
				>
					<LayoutDashboard aria-hidden="true" />
					Profile
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem
					variant="destructive"
					disabled={signingOut}
					onClick={handleSignOut}
					className="gap-2 px-2 py-2 cursor-pointer"
				>
					<LogOut aria-hidden="true" />
					{signingOut ? "Logging out..." : "Logout"}
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
