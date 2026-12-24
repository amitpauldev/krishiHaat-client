"use client";

import { MapPin, ReceiptText, Sprout } from "lucide-react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import type { Order } from "@/features/orders";
import { OrderProgress } from "./order-progress";
import { OrderThumbnail } from "./order-thumbnail";
import { PaymentBadge } from "./payment-badge";
import {
	formatOrderDate,
	formatQuantity,
	formatTaka,
} from "./order-utils";

function DetailField({
	label,
	value,
}: {
	label: string;
	value: string;
}) {
	return (
		<div className="min-w-0">
			<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
				{label}
			</dt>
			<dd className="mt-1.5 text-sm font-medium break-words text-foreground">
				{value || "—"}
			</dd>
		</div>
	);
}

function SummaryStat({
	label,
	value,
	highlight = false,
}: {
	label: string;
	value: string;
	highlight?: boolean;
}) {
	return (
		<div
			className={
				highlight
					? "rounded-2xl border border-brand/15 bg-secondary/60 p-3.5"
					: "rounded-2xl border border-border bg-background/60 p-3.5"
			}
		>
			<dt
				className={
					highlight
						? "text-[11px] font-semibold tracking-wide text-brand/80 uppercase"
						: "text-[11px] font-semibold tracking-wide text-muted-foreground uppercase"
				}
			>
				{label}
			</dt>
			<dd
				className={
					highlight
						? "mt-1.5 text-lg font-bold text-brand"
						: "mt-1.5 text-sm font-semibold text-foreground"
				}
			>
				{value}
			</dd>
		</div>
	);
}

export function OrderDetailDialog({
	order,
	onOpenChange,
}: {
	order: Order | null;
	onOpenChange: (open: boolean) => void;
}) {
	if (!order) return null;

	const deliveryLocation = [order.deliveryAddress, order.deliveryDistrict]
		.filter(Boolean)
		.join(", ");

	return (
		<Dialog open onOpenChange={onOpenChange}>
			<DialogContent className="max-h-[90vh] gap-0 overflow-y-auto rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl shadow-brand/10 ring-0 sm:max-w-2xl">
				<div className="border-b border-border bg-secondary/40 p-5 pr-14 sm:p-6 sm:pr-14">
					<DialogHeader className="gap-3">
						<div className="flex items-start gap-4">
							<OrderThumbnail
								order={order}
								className="size-20 rounded-2xl"
							/>
							<div className="min-w-0 flex-1">
								<p className="text-[10px] font-bold tracking-[0.16em] text-brand uppercase">
									Order details
								</p>
								<DialogTitle className="mt-1 font-heading text-xl leading-snug font-semibold tracking-tight text-foreground sm:text-2xl">
									{order.batchTitle || order.cropName || "Order"}
								</DialogTitle>
								<DialogDescription className="mt-1 text-sm text-muted-foreground">
									{order.farmName || "Farm information unavailable"}
								</DialogDescription>
								<div className="mt-3 flex flex-wrap items-center gap-2.5">
									<OrderProgress status={order.status} />
									<PaymentBadge status={order.paymentStatus} />
								</div>
							</div>
						</div>
					</DialogHeader>
				</div>

				<div className="space-y-5 p-5 sm:p-6">
					<dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
						<SummaryStat
							label="Total"
							value={formatTaka(order.totalAmount)}
							highlight
						/>
						<SummaryStat
							label="Quantity"
							value={formatQuantity(order.quantityKg)}
						/>
						<SummaryStat
							label="Price / kg"
							value={formatTaka(order.pricePerKg)}
						/>
						<SummaryStat
							label="Delivery"
							value={formatTaka(order.deliveryCharge)}
						/>
					</dl>

					<div className="grid gap-4 sm:grid-cols-2">
						<section className="rounded-2xl border border-border p-4">
							<h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
								<Sprout className="size-4 text-brand" aria-hidden="true" />
								Order information
							</h3>
							<dl className="mt-4 grid gap-4">
								<DetailField
									label="Harvest date"
									value={formatOrderDate(order.harvestDate)}
								/>
								<DetailField
									label="Order placed"
									value={formatOrderDate(order.createdAt)}
								/>
								<DetailField label="Crop" value={order.cropName} />
								<DetailField
									label="Order ID"
									value={order._id}
								/>
							</dl>
						</section>

						<section className="rounded-2xl border border-border p-4">
							<h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
								<MapPin className="size-4 text-brand" aria-hidden="true" />
								Delivery information
							</h3>
							<dl className="mt-4 grid gap-4">
								<DetailField label="Recipient" value={order.buyerName} />
								<DetailField label="Phone" value={order.buyerPhone} />
								<DetailField label="Email" value={order.buyerEmail} />
								<DetailField
									label="Address"
									value={deliveryLocation}
								/>
							</dl>
						</section>
					</div>

					<section className="rounded-2xl border border-border p-4">
						<h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
							<ReceiptText className="size-4 text-brand" aria-hidden="true" />
							Payment details
						</h3>
						<dl className="mt-4 grid gap-4 sm:grid-cols-3">
							<div>
								<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
									Payment status
								</dt>
								<dd className="mt-1.5">
									<PaymentBadge status={order.paymentStatus} />
								</dd>
							</div>
							<DetailField
								label="Transaction ID"
								value={order.tranId}
							/>
							<DetailField
								label="Batch ID"
								value={order.batchId}
							/>
						</dl>
					</section>
				</div>
			</DialogContent>
		</Dialog>
	);
}
