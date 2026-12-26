"use client";

import { useState } from "react";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import type { Batch, BatchStatus } from "@/features/batches";
import {
	BatchStatusFilters,
	type BatchFilter,
} from "@/features/operator-dashboard/my-batches/batch-status-filters";

export type BatchRow = Pick<
	Batch,
	| "_id"
	| "title"
	| "farmName"
	| "operatorName"
	| "cropName"
	| "harvestDate"
	| "totalKg"
	| "availableKg"
	| "status"
>;

const badges: Record<BatchStatus, string> = {
	open: "border-brand/15 bg-secondary text-brand",
	dispatched: "border-sky-200 bg-sky-50 text-sky-800",
	delivered: "border-emerald-200 bg-emerald-50 text-emerald-800",
	cancelled: "border-rose-200 bg-rose-50 text-rose-700",
};
const date = new Intl.DateTimeFormat("en-BD", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "Asia/Dhaka",
});
const quantity = new Intl.NumberFormat("en-BD");

export function AdminBatches({ batches }: { batches: BatchRow[] }) {
	const [filter, setFilter] = useState<BatchFilter>("all");
	const counts = {
		all: batches.length,
		open: 0,
		dispatched: 0,
		delivered: 0,
		cancelled: 0,
	};
	for (const batch of batches) counts[batch.status]++;
	const rows =
		filter === "all"
			? batches
			: batches.filter((batch) => batch.status === filter);

	return (
		<section className="space-y-6">
			<header className="sticky top-16 z-10 backdrop-blur-2xl flex flex-wrap items-end justify-between gap-4">
				<div>
					<h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
						All batches
					</h1>
					<p className="mt-1 text-sm text-muted-foreground">
						Every batch on the platform. Read only.
					</p>
				</div>
				<div className="max-w-full overflow-x-auto rounded-full">
					<div className="w-max">
						<BatchStatusFilters
							value={filter}
							counts={counts}
							onChange={setFilter}
						/>
					</div>
				</div>
			</header>
			<div className="overflow-hidden rounded-3xl border bg-card shadow-sm shadow-brand/5">
				{rows.length === 0 ? (
					<p
						role="status"
						className="px-5 py-16 text-center text-sm text-muted-foreground"
					>
						{filter === "all"
							? "No batches have been created yet."
							: `No ${filter} batches.`}
					</p>
				) : (
					<Table aria-label="Platform batches" className="max-xl:block">
						<TableHeader className="bg-secondary/70 max-xl:sr-only">
							<TableRow>
								{[
									"Batch",
									"Operator",
									"Crop",
									"Harvest",
									"Sold / total",
									"Status",
								].map((label) => (
									<TableHead
										key={label}
										className="h-12 px-4 text-xs font-semibold text-muted-foreground"
									>
										{label}
									</TableHead>
								))}
							</TableRow>
						</TableHeader>
						<TableBody className="max-xl:block">
							{rows.map((batch) => {
								const sold = Math.max(0, batch.totalKg - batch.availableKg);
								return (
									<TableRow
										key={batch._id}
										className="hover:bg-secondary/25 max-xl:grid max-xl:grid-cols-[minmax(0,1fr)_auto] max-xl:gap-3 max-xl:p-5 [&>td]:p-0 xl:[&>td]:p-4"
									>
										<TableCell className="font-semibold whitespace-normal wrap-anywhere xl:w-[26%]">
											{batch.title}
										</TableCell>
										<TableCell className="whitespace-normal wrap-anywhere max-xl:col-span-2 xl:w-[22%]">
											{batch.farmName}
											<span className="mt-0.5 block text-xs text-muted-foreground">
												{batch.operatorName}
											</span>
										</TableCell>
										<TableCell className="whitespace-normal wrap-anywhere">
											<span className="block text-xs text-muted-foreground xl:hidden">
												Crop
											</span>
											{batch.cropName}
										</TableCell>
										<TableCell>
											<span className="block text-xs text-muted-foreground xl:hidden">
												Harvest
											</span>
											{date.format(new Date(batch.harvestDate))}
										</TableCell>
										<TableCell className="tabular-nums max-xl:col-span-2">
											<span className="text-xs text-muted-foreground xl:hidden">
												Sold / total ·{" "}
											</span>
											{quantity.format(sold)} / {quantity.format(batch.totalKg)}{" "}
											kg
										</TableCell>
										<TableCell className="max-xl:col-start-2 max-xl:row-start-1 max-xl:justify-self-end">
											<span
												className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium capitalize ${badges[batch.status]}`}
											>
												{batch.status}
											</span>
										</TableCell>
									</TableRow>
								);
							})}
						</TableBody>
					</Table>
				)}
			</div>
		</section>
	);
}
