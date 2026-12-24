"use client";

import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import type { Order } from "@/features/orders";
import { OrderProgress } from "./order-progress";
import { OrderThumbnail } from "./order-thumbnail";
import { PaymentBadge } from "./payment-badge";
import {
	formatOrderDate,
	formatQuantity,
	formatTaka,
} from "./order-utils";

export function OrdersTable({
	orders,
	onSelectOrder,
}: {
	orders: Order[];
	onSelectOrder: (order: Order) => void;
}) {
	return (
		<div className="hidden overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-brand/5 xl:block">
			<Table className="min-w-[900px] border-collapse text-left">
				<TableHeader className="bg-[#f3f6ed] [&_tr]:border-0">
					<TableRow className="border-0 hover:bg-transparent">
						<TableHead className="h-auto px-5 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Batch
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Farm
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Kg
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Total
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Harvest
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Progress
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Payment
						</TableHead>
						<TableHead className="h-auto w-12 px-4 py-4">
							<span className="sr-only">View details</span>
						</TableHead>
					</TableRow>
				</TableHeader>

				<TableBody>
					{orders.map((order) => (
						<TableRow
							key={order._id}
							onClick={() => onSelectOrder(order)}
							className="cursor-pointer border-border/80 align-middle transition-colors hover:bg-secondary/30"
						>
							<TableCell className="px-5 py-3.5">
								<div className="flex min-w-0 items-center gap-3">
									<OrderThumbnail order={order} />
									<div className="min-w-0">
										<p className="line-clamp-2 max-w-64 text-sm leading-snug font-semibold text-foreground">
											{order.batchTitle || order.cropName || "Untitled batch"}
										</p>
										{order.cropName &&
										order.cropName !== order.batchTitle ? (
											<p className="mt-1 text-xs text-muted-foreground">
												{order.cropName}
											</p>
										) : null}
									</div>
								</div>
							</TableCell>
							<TableCell className="px-4 py-3.5 text-sm whitespace-normal text-muted-foreground">
								{order.farmName || "—"}
							</TableCell>
							<TableCell className="px-4 py-3.5 text-sm whitespace-nowrap text-foreground">
								{formatQuantity(order.quantityKg)}
							</TableCell>
							<TableCell className="px-4 py-3.5 text-sm font-semibold whitespace-nowrap text-foreground">
								{formatTaka(order.totalAmount)}
							</TableCell>
							<TableCell className="px-4 py-3.5 text-sm whitespace-nowrap text-foreground">
								{formatOrderDate(order.harvestDate)}
							</TableCell>
							<TableCell className="px-4 py-3.5">
								<OrderProgress status={order.status} />
							</TableCell>
							<TableCell className="px-4 py-3.5">
								<PaymentBadge status={order.paymentStatus} />
							</TableCell>
							<TableCell className="px-4 py-3.5 text-right">
								<Button
									type="button"
									variant="ghost"
									size="icon-sm"
									aria-label={`View details for ${order.batchTitle || order.cropName}`}
									onClick={(event) => {
										event.stopPropagation();
										onSelectOrder(order);
									}}
									className="rounded-full text-muted-foreground hover:bg-secondary hover:text-brand"
								>
									<ChevronRight className="size-4" aria-hidden="true" />
								</Button>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
