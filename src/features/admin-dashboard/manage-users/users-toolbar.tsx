"use client";

import { RefreshCw, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type UsersToolbarProps = {
	searchQuery: string;
	onSearchChange: (value: string) => void;
	totalCount: number;
	visibleCount: number;
	isRefreshing: boolean;
	onRefresh: () => void;
};

export function UsersToolbar({
	searchQuery,
	onSearchChange,
	totalCount,
	visibleCount,
	isRefreshing,
	onRefresh,
}: UsersToolbarProps) {
	return (
		<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
			<div className="relative w-full sm:max-w-sm">
				<label htmlFor="admin-users-search" className="sr-only">
					Search users
				</label>
				<Search
					className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
					aria-hidden="true"
				/>
				<Input
					id="admin-users-search"
					type="search"
					value={searchQuery}
					onChange={(event) => onSearchChange(event.target.value)}
					placeholder="Search name, email, farm, or district"
					className="h-11 rounded-full border-border bg-card pr-10 pl-11 text-sm shadow-sm shadow-brand/5 placeholder:text-muted-foreground/70 focus-visible:border-brand focus-visible:ring-brand/20 [&::-webkit-search-cancel-button]:appearance-none"
				/>
				{searchQuery ? (
					<button
						type="button"
						aria-label="Clear search"
						onClick={() => onSearchChange("")}
						className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
					>
						<X className="size-4" aria-hidden="true" />
					</button>
				) : null}
			</div>

			<div className="flex items-center justify-between gap-3 sm:justify-end">
				<p
					className="text-sm text-muted-foreground"
					aria-live="polite"
					aria-atomic="true"
				>
					Showing{" "}
					<span className="font-semibold text-foreground">{visibleCount}</span>{" "}
					of{" "}
					<span className="font-semibold text-foreground">{totalCount}</span>{" "}
					{totalCount === 1 ? "user" : "users"}
				</p>
				<Button
					type="button"
					variant="outline"
					disabled={isRefreshing}
					aria-busy={isRefreshing}
					onClick={onRefresh}
					className="h-10 shrink-0 rounded-full border-border bg-card px-4 text-sm font-semibold text-foreground shadow-sm shadow-brand/5 hover:bg-secondary"
				>
					<RefreshCw
						className={cn("size-4", isRefreshing && "animate-spin")}
						aria-hidden="true"
					/>
					{isRefreshing ? "Refreshing..." : "Refresh"}
				</Button>
			</div>
		</div>
	);
}
