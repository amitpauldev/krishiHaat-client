"use client";

import Image from "next/image";
import { LoaderCircle, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Batch, BatchStatus } from "@/features/batches";

function formatHarvestDate(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "—";
	return new Intl.DateTimeFormat("en-BD", {
		day: "numeric",
		month: "short",
		year: "numeric",
	}).format(date);
}

function formatPrice(value: number) {
	return `৳${new Intl.NumberFormat("en-BD", {
		maximumFractionDigits: 2,
	}).format(value)}`;
}

function statusStyle(status: BatchStatus) {
	switch (status) {
		case "open":
			return "border-[#dce9cf] bg-[#eef4e6] text-brand";
		case "dispatched":
			return "border-[#cfe1e8] bg-[#e1eef2] text-[#315d6c]";
		case "delivered":
			return "border-emerald-200 bg-emerald-50 text-emerald-700";
		case "cancelled":
			return "border-rose-200 bg-rose-50 text-rose-700";
	}
}

export function BatchesTable({
	batches,
	pendingBatchId,
	onViewOrders,
	onDispatch,
	onDeliver,
	onEdit,
	onCancel,
	onDelete,
}: {
	batches: Batch[];
	pendingBatchId: string | null;
	onViewOrders: (batch: Batch) => void;
	onDispatch: (batch: Batch) => void;
	onDeliver: (batch: Batch) => void;
	onEdit: (batch: Batch) => void;
	onCancel: (batch: Batch) => void;
	onDelete: (batch: Batch) => void;
}) {
	return (
		<div className="overflow-x-auto">
			<table className="w-full min-w-[1020px] border-collapse text-left">
				<thead className="bg-[#f3f6ed] text-xs font-semibold text-muted-foreground">
					<tr>
						<th className="px-4 py-4 font-semibold sm:px-5">Batch</th>
						<th className="px-4 py-4 font-semibold">Harvest</th>
						<th className="px-4 py-4 font-semibold">Sold / total</th>
						<th className="px-4 py-4 font-semibold">Price</th>
						<th className="px-4 py-4 font-semibold">Status</th>
						<th className="px-4 py-4 font-semibold">Actions</th>
					</tr>
				</thead>
				<tbody>
					{batches.map((batch) => {
						const soldKg = Math.max(0, batch.totalKg - batch.availableKg);
						const isPending = pendingBatchId === batch._id;

						return (
							<tr
								key={batch._id}
								className="border-t border-border/80 align-middle transition-colors hover:bg-secondary/20"
							>
								<td className="px-4 py-4 sm:px-5">
									<div className="flex min-w-56 items-center gap-3">
										<div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary/60">
											{batch.image ? (
												<Image
													src={batch.image}
													alt=""
													width={56}
													height={56}
													unoptimized
													className="size-full object-cover"
												/>
											) : (
												<Package className="size-5 text-brand" aria-hidden="true" />
											)}
										</div>
										<div className="min-w-0">
											<p className="max-w-64 text-sm font-semibold text-foreground">
												{batch.title}
											</p>
											<p className="mt-1 text-xs text-muted-foreground">
												{batch.cropName || batch.category}
											</p>
										</div>
									</div>
								</td>
								<td className="whitespace-nowrap px-4 py-4 text-sm text-foreground">
									{formatHarvestDate(batch.harvestDate)}
								</td>
								<td className="whitespace-nowrap px-4 py-4 text-sm text-foreground">
									<span>
										{new Intl.NumberFormat("en-BD").format(soldKg)} /{" "}
										{new Intl.NumberFormat("en-BD").format(batch.totalKg)} kg
									</span>
									{batch.availableKg <= 0 ? (
										<span className="ml-2 inline-flex rounded-full bg-[#273c2c] px-2 py-0.5 text-[10px] font-semibold text-[#f3c02d]">
											Sold out
										</span>
									) : null}
								</td>
								<td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-foreground">
									{formatPrice(batch.pricePerKg)}
								</td>
								<td className="px-4 py-4">
									<span
										className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] leading-none font-semibold capitalize ${statusStyle(batch.status)}`}
									>
										{batch.status}
									</span>
								</td>
								<td className="px-4 py-3">
									<div className="flex min-w-[340px] flex-wrap items-center gap-1.5">
										<Button
											type="button"
											size="sm"
											variant="secondary"
											onClick={() => onViewOrders(batch)}
											className="h-8 rounded-full bg-secondary px-3 text-xs font-semibold text-brand hover:bg-accent"
										>
											View orders
										</Button>
										{batch.status === "open" ? (
											<>
												<Button
													type="button"
													size="sm"
													disabled={Boolean(pendingBatchId)}
													onClick={() => onDispatch(batch)}
													className="h-8 rounded-full bg-brand px-3 text-xs font-semibold text-white hover:bg-brand-light"
												>
													{isPending ? (
														<LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
													) : null}
													Mark dispatched
												</Button>
												<Button
													type="button"
													size="sm"
													variant="outline"
													disabled={Boolean(pendingBatchId)}
													onClick={() => onEdit(batch)}
													className="h-8 rounded-full border-border px-3 text-xs font-semibold"
												>
													Edit
												</Button>
												<Button
													type="button"
													size="sm"
													variant="ghost"
													disabled={Boolean(pendingBatchId)}
													onClick={() => onCancel(batch)}
													className="h-8 rounded-full px-2.5 text-xs font-semibold text-destructive hover:bg-destructive/5 hover:text-destructive"
												>
													Cancel
												</Button>
												<Button
													type="button"
													size="sm"
													variant="ghost"
													disabled={Boolean(pendingBatchId)}
													onClick={() => onDelete(batch)}
													className="h-8 rounded-full px-2.5 text-xs font-semibold text-destructive hover:bg-destructive/5 hover:text-destructive"
												>
													Delete
												</Button>
											</>
										) : null}
										{batch.status === "dispatched" ? (
											<Button
												type="button"
												size="sm"
												disabled={Boolean(pendingBatchId)}
												onClick={() => onDeliver(batch)}
												className="h-8 rounded-full bg-brand px-3 text-xs font-semibold text-white hover:bg-brand-light"
											>
												{isPending ? (
													<LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
												) : null}
												Mark delivered
											</Button>
										) : null}
									</div>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
