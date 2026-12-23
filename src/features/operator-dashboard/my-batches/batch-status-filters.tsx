"use client";

import type { BatchStatus } from "@/features/batches";

export type BatchFilter = "all" | BatchStatus;

const FILTERS: { value: BatchFilter; label: string }[] = [
	{ value: "all", label: "All" },
	{ value: "open", label: "Open" },
	{ value: "dispatched", label: "Dispatched" },
	{ value: "delivered", label: "Delivered" },
	{ value: "cancelled", label: "Cancelled" },
];

export function BatchStatusFilters({
	value,
	counts,
	onChange,
}: {
	value: BatchFilter;
	counts: Record<BatchFilter, number>;
	onChange: (filter: BatchFilter) => void;
}) {
	return (
		<div
			className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-card p-1"
			aria-label="Filter batches by status"
		>
			{FILTERS.map(({ value: filter, label }) => (
				<button
					key={filter}
					type="button"
					aria-pressed={value === filter}
					onClick={() => onChange(filter)}
					className={`rounded-full px-3 py-2 text-xs font-semibold transition-colors ${
						value === filter
							? "bg-brand text-white shadow-sm"
							: "text-muted-foreground hover:bg-secondary hover:text-foreground"
					}`}
				>
					{label} <span className="ml-0.5 opacity-75">{counts[filter]}</span>
				</button>
			))}
		</div>
	);
}
