import { cn } from "@/lib/utils";
import type { OverviewStats } from "./overview.types";
import { formatKg, formatTaka } from "./overview-utils";

function StatCard({
	label,
	value,
	caption,
	highlight = false,
}: {
	label: string;
	value: string;
	caption?: string;
	highlight?: boolean;
}) {
	return (
		<div
			className={cn(
				"flex min-h-[132px] flex-col rounded-3xl border p-5 shadow-sm sm:p-6",
				highlight
					? "border-brand bg-brand text-white shadow-brand/15"
					: "border-border bg-card shadow-brand/5",
			)}
		>
			<p
				className={cn(
					"text-xs font-medium sm:text-sm",
					highlight ? "text-white/75" : "text-muted-foreground",
				)}
			>
				{label}
			</p>
			<p
				className={cn(
					"mt-3 font-heading text-3xl leading-none font-semibold tracking-tight sm:text-4xl",
					highlight ? "text-[#f3c02d]" : "text-foreground",
				)}
			>
				{value}
			</p>
			{caption ? (
				<p
					className={cn(
						"mt-2.5 text-xs",
						highlight ? "text-white/70" : "text-muted-foreground",
					)}
				>
					{caption}
				</p>
			) : null}
		</div>
	);
}

export function OverviewStatCards({ stats }: { stats: OverviewStats }) {
	return (
		<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
			<StatCard label="Total orders" value={String(stats.totalOrders)} />
			<StatCard
				label="Active orders"
				value={String(stats.activeOrders)}
				caption="Confirmed or dispatched"
			/>
			<StatCard
				label="Total kg purchased"
				value={formatKg(stats.totalKg)}
			/>
			<StatCard
				label="Total spent"
				value={formatTaka(stats.totalSpent)}
				highlight
			/>
		</div>
	);
}
