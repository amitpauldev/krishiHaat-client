"use client";

import { ChevronRight } from "lucide-react";
import type { Order } from "@/features/orders";
import { OrderProgress } from "./order-progress";
import { OrderThumbnail } from "./order-thumbnail";
import { PaymentBadge } from "./payment-badge";
import {
	formatOrderDate,
	formatQuantity,
	formatTaka,
} from "./order-utils";

export function OrdersMobileList({
	orders,
	onSelectOrder,
}: {
	orders: Order[];
	onSelectOrder: (order: Order) => void;
}) {
	return (
		<ul className="space-y-3 xl:hidden">
			{orders.map((order) => (
				<li key={order._id}>
					<article className="relative rounded-3xl border border-border bg-card p-4 shadow-sm shadow-brand/5 transition-colors hover:bg-secondary/20 sm:p-5">
						<div className="flex items-start gap-3">
							<OrderThumbnail order={order} />
							<div className="min-w-0 flex-1">
								<p className="text-sm leading-snug font-semibold text-foreground">
									{order.batchTitle || order.cropName || "Untitled batch"}
								</p>
								<p className="mt-1 text-xs text-muted-foreground">
									{order.farmName || "—"}
								</p>
							</div>
							<PaymentBadge status={order.paymentStatus} />
						</div>

						<dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl bg-secondary/40 px-4 py-3.5 text-sm sm:grid-cols-3">
							<div>
								<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
									Quantity
								</dt>
								<dd className="mt-1.5 font-medium text-foreground">
									{formatQuantity(order.quantityKg)}
								</dd>
							</div>
							<div>
								<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
									Total
								</dt>
								<dd className="mt-1.5 font-semibold text-foreground">
									{formatTaka(order.totalAmount)}
								</dd>
							</div>
							<div>
								<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
									Harvest
								</dt>
								<dd className="mt-1.5 font-medium text-foreground">
									{formatOrderDate(order.harvestDate)}
								</dd>
							</div>
						</dl>

						<div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
							<OrderProgress status={order.status} />
							<button
								type="button"
								onClick={() => onSelectOrder(order)}
								className="inline-flex items-center gap-1 rounded-full text-xs font-semibold text-brand after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand/40"
							>
								View details
								<ChevronRight className="size-3.5" aria-hidden="true" />
							</button>
						</div>
					</article>
				</li>
			))}
		</ul>
	);
}
