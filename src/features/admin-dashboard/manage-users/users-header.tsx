"use client";

import { cn } from "@/lib/utils";
import type { UserFilter } from "./user-types";
import { USER_FILTER_TABS, type UserFilterCounts } from "./user-utils";

type UsersHeaderProps = {
	counts: UserFilterCounts;
	activeFilter: UserFilter;
	onFilterChange: (filter: UserFilter) => void;
};

export function UsersHeader({
	counts,
	activeFilter,
	onFilterChange,
}: UsersHeaderProps) {
	return (
		<header className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
			<div className="min-w-0">
				<h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl">
					Manage users
				</h1>
				<p className="mt-2 text-base text-muted-foreground">
					Verify farmer groups before they can post batches.
				</p>
			</div>

			<div className="-mx-1 max-w-full overflow-x-auto px-1 pb-1 xl:pb-0">
				<div
					role="group"
					aria-label="Filter users"
					className="inline-flex min-w-max items-center gap-1 rounded-full border border-border bg-card p-1.5 shadow-sm shadow-brand/5"
				>
					{USER_FILTER_TABS.map((tab) => {
						const isActive = activeFilter === tab.id;

						return (
							<button
								key={tab.id}
								type="button"
								aria-pressed={isActive}
								onClick={() => onFilterChange(tab.id)}
								className={cn(
									"inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
									isActive
										? "bg-brand text-white shadow-sm shadow-brand/20"
										: "text-muted-foreground hover:bg-secondary hover:text-brand",
								)}
							>
								<span>{tab.label}</span>
								<span
									className={cn(
										"text-xs font-bold tabular-nums",
										isActive ? "text-white/75" : "text-muted-foreground/75",
									)}
								>
									{counts[tab.id]}
								</span>
							</button>
						);
					})}
				</div>
			</div>
		</header>
	);
}
