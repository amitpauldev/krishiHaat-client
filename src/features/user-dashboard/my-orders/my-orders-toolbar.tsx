"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { OrderFilter, OrderFilterCounts } from "./my-orders.types";
import { ORDER_FILTERS } from "./order-utils";

type MyOrdersToolbarProps = {
	filter: OrderFilter;
	counts: OrderFilterCounts;
	searchQuery: string;
	onFilterChange: (filter: OrderFilter) => void;
	onSearchChange: (value: string) => void;
};

export function MyOrdersToolbar({
	filter,
	counts,
	searchQuery,
	onFilterChange,
	onSearchChange,
}: MyOrdersToolbarProps) {
	return (
		<div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
			<div className="-mx-1 max-w-full overflow-x-auto px-1 pb-1 lg:pb-0">
				<div
					role="group"
					aria-label="Filter orders by status"
					className="inline-flex min-w-max items-center gap-1 rounded-full border border-border bg-card p-1.5 shadow-sm shadow-brand/5"
				>
					{ORDER_FILTERS.map((tab) => {
						const isActive = filter === tab.value;

						return (
							<button
								key={tab.value}
								type="button"
								aria-pressed={isActive}
								onClick={() => onFilterChange(tab.value)}
								className={cn(
									"inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
									isActive
										? "bg-brand text-white shadow-sm shadow-brand/20"
										: "text-muted-foreground hover:bg-secondary hover:text-brand",
								)}
							>
								<span>{tab.label}</span>
								<span
									className={cn(
										"text-xs font-bold tabular-nums",
										isActive ? "text-white/75" : "text-muted-foreground/70",
									)}
								>
									{counts[tab.value]}
								</span>
							</button>
						);
					})}
				</div>
			</div>

			<div className="relative w-full lg:w-72 lg:shrink-0">
				<label htmlFor="user-orders-search" className="sr-only">
					Search orders
				</label>
				<Search
					className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
					aria-hidden="true"
				/>
				<Input
					id="user-orders-search"
					type="search"
					value={searchQuery}
					onChange={(event) => onSearchChange(event.target.value)}
					placeholder="Search by crop or farm"
					className="h-11 rounded-full border-border bg-card pr-10 pl-10 text-sm shadow-sm shadow-brand/5 placeholder:text-muted-foreground/70 focus-visible:border-brand focus-visible:ring-brand/20 [&::-webkit-search-cancel-button]:appearance-none"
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
		</div>
	);
}
