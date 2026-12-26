import Link from "next/link";
import { Truck } from "lucide-react";
import type { Order } from "@/features/orders";
import { OrderProgress } from "../my-orders/order-progress";
import { formatKg, formatOverviewDate } from "./overview-utils";

export function ActiveOrdersCard({ orders }: { orders: Order[] }) {
	return (
		<section className="flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-sm shadow-brand/5 sm:p-6">
			<div className="flex items-start justify-between gap-3">
				<h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
					On the way to you
				</h2>
				<Link
					href="/dashboard/user/orders"
					className="shrink-0 rounded-full text-xs font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
				>
					All orders
				</Link>
			</div>

			{orders.length === 0 ? (
				<div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
					<div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-brand">
						<Truck className="size-6" aria-hidden="true" />
					</div>
					<p className="mt-4 text-sm font-medium text-foreground">
						Nothing on the way right now
					</p>
					<p className="mt-1 max-w-xs text-xs text-muted-foreground">
						Confirmed and dispatched orders will show up here with their
						delivery progress.
					</p>
				</div>
			) : (
				<ul className="mt-5 divide-y divide-border/70">
					{orders.map((order) => (
						<li key={order._id}>
							<Link
								href="/dashboard/user/orders"
								className="-mx-2 block rounded-2xl px-2 py-4 transition-colors hover:bg-secondary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 first:pt-0 last:pb-0"
							>
								<p className="text-sm font-semibold text-foreground">
									{order.batchTitle || order.cropName || "Untitled batch"}
								</p>
								<p className="mt-1 text-xs text-muted-foreground">
									{formatKg(order.quantityKg)}, harvest{" "}
									{formatOverviewDate(order.harvestDate)}
								</p>
								<div className="mt-3">
									<OrderProgress status={order.status} />
								</div>
							</Link>
						</li>
					))}
				</ul>
			)}
		</section>
	);
}
