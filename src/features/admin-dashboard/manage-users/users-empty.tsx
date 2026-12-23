"use client";

import { RefreshCw, SearchX, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type UsersEmptyProps = {
	hasAnyUsers: boolean;
	isRefreshing: boolean;
	onRefresh: () => void;
	onClearFilters: () => void;
};

export function UsersEmpty({
	hasAnyUsers,
	isRefreshing,
	onRefresh,
	onClearFilters,
}: UsersEmptyProps) {
	if (!hasAnyUsers) {
		return (
			<div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center shadow-sm shadow-brand/5">
				<div className="flex size-16 items-center justify-center rounded-2xl bg-secondary text-brand">
					<Users className="size-8" aria-hidden="true" />
				</div>
				<h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
					No users yet
				</h2>
				<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
					New accounts will appear here once people register for KrishiHaat.
				</p>
				<Button
					type="button"
					variant="outline"
					disabled={isRefreshing}
					aria-busy={isRefreshing}
					onClick={onRefresh}
					className="mt-6 h-11 rounded-full border-border bg-background px-5 text-sm font-semibold text-foreground hover:bg-secondary"
				>
					<RefreshCw
						className={cn("size-4", isRefreshing && "animate-spin")}
						aria-hidden="true"
					/>
					{isRefreshing ? "Checking..." : "Check again"}
				</Button>
			</div>
		);
	}

	return (
		<div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center shadow-sm shadow-brand/5">
			<div className="flex size-16 items-center justify-center rounded-2xl bg-secondary text-brand">
				<SearchX className="size-8" aria-hidden="true" />
			</div>
			<h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
				No users match this view
			</h2>
			<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
				Try a different name, email, farm, or filter to find who you&apos;re
				looking for.
			</p>
			<Button
				type="button"
				variant="secondary"
				onClick={onClearFilters}
				className="mt-6 h-11 rounded-full bg-secondary px-5 text-sm font-semibold text-brand hover:bg-accent"
			>
				<X className="size-4" aria-hidden="true" />
				Clear search and filters
			</Button>
		</div>
	);
}
