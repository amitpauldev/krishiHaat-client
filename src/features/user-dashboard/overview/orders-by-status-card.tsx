import type { StatusBreakdownItem } from "./overview.types";

export function OrdersByStatusCard({
	items,
	totalOrders,
}: {
	items: StatusBreakdownItem[];
	totalOrders: number;
}) {
	return (
		<section className="rounded-3xl border border-border bg-card p-5 shadow-sm shadow-brand/5 sm:p-6">
			<h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
				Orders by status
			</h2>
			<p className="mt-1 text-xs text-muted-foreground sm:text-sm">
				{totalOrders} {totalOrders === 1 ? "order" : "orders"} in total
			</p>

			{items.length === 0 ? (
				<p className="mt-6 text-sm text-muted-foreground">
					No orders to summarize yet.
				</p>
			) : (
				<>
					<div className="mt-5 flex h-3.5 w-full overflow-hidden rounded-full bg-secondary">
						{items.map((item) => (
							<div
								key={item.status}
								title={`${item.label}: ${item.count}`}
								className="h-full border-r-2 border-card last:border-r-0"
								style={{
									width: `${(item.count / totalOrders) * 100}%`,
									backgroundColor: item.color,
								}}
							/>
						))}
					</div>

					<ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
						{items.map((item) => (
							<li key={item.status} className="flex items-center gap-2 text-sm">
								<span
									className="size-2.5 shrink-0 rounded-sm"
									style={{ backgroundColor: item.color }}
									aria-hidden="true"
								/>
								<span className="min-w-0 flex-1 truncate text-muted-foreground">
									{item.label}
								</span>
								<span className="font-semibold tabular-nums text-foreground">
									{item.count}
								</span>
							</li>
						))}
					</ul>
				</>
			)}
		</section>
	);
}
