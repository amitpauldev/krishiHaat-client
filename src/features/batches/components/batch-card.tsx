"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Package } from "lucide-react";
import type { Batch } from "@/features/batches";

function formatHarvestDate(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "Date to be announced";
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

export function BatchCard({ batch }: { batch: Batch }) {
	const soldKg = Math.max(0, batch.totalKg - batch.availableKg);
	const availableKg = Math.max(0, batch.availableKg);
	const soldPercent =
		batch.totalKg > 0
			? Math.min(100, Math.max(0, (soldKg / batch.totalKg) * 100))
			: 0;

	return (
		<article className="group overflow-hidden rounded-3xl border border-[#dce4d0] bg-white shadow-sm shadow-brand/5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/10">
			<div className="relative aspect-[1.65] overflow-hidden bg-[#e6efe2]">
				{batch.image ? (
					<Image
						src={batch.image}
						alt={batch.title}
						fill
						unoptimized
						sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
						className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
					/>
				) : (
					<div className="flex size-full items-center justify-center bg-gradient-to-br from-[#dcebd0] to-[#f4e3b2]">
						<Package className="size-12 text-brand/60" aria-hidden="true" />
					</div>
				)}
				<div className="pointer-events-none absolute inset-3 rounded-xl border-2 border-dashed border-white/55" />
				<span className="absolute top-3 left-3 max-w-[75%] truncate rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand shadow-sm">
					{batch.cropName || batch.category}
				</span>
			</div>

			<div className="p-4 sm:p-5">
				<h2 className="line-clamp-2 min-h-12 font-heading text-lg leading-6 font-semibold text-foreground">
					{batch.title}
				</h2>
				<p className="mt-1 truncate text-sm text-muted-foreground">
					{batch.farmName || batch.operatorName}
				</p>

				<div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground">
					<span className="flex min-w-0 items-center gap-1.5 truncate">
						<MapPin className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
						{batch.district}
					</span>
					<span className="flex shrink-0 items-center gap-1.5">
						<CalendarDays
							className="size-3.5 text-brand"
							aria-hidden="true"
						/>
						{formatHarvestDate(batch.harvestDate)}
					</span>
				</div>

				<div className="mt-4">
					<div
						className="h-2 overflow-hidden rounded-full bg-[#e1e9d8]"
						role="progressbar"
						aria-label="Batch quantity booked"
						aria-valuemin={0}
						aria-valuemax={batch.totalKg}
						aria-valuenow={soldKg}
					>
						<div
							className="h-full rounded-full bg-harvest transition-[width]"
							style={{ width: `${soldPercent}%` }}
						/>
					</div>
					<div className="mt-1.5 flex justify-between gap-2 text-[11px] text-muted-foreground">
						<span>{soldKg} kg booked</span>
						<span>{availableKg} kg left</span>
					</div>
				</div>

				<div className="mt-4 flex items-end justify-between gap-3">
					<p className="font-heading text-xl leading-none font-semibold text-foreground">
						{formatPrice(batch.pricePerKg)}
						<span className="ml-1 font-sans text-xs font-normal text-muted-foreground">
							/kg
						</span>
					</p>
					<Link
						href={`/batches/${batch._id}`}
						className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-brand px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
					>
						View details
					</Link>
				</div>
			</div>
		</article>
	);
}
