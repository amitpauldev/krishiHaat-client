"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CropThumbnail } from "@/features/admin-dashboard/manage-crops/crop-thumbnail";
import { getOpenBatches } from "../open-batches";
import { getAllBatches } from "@/features/batches/queries/get-all-batches";
import { getAllCrops } from "@/features/crops/queries/get-all-crops";
import type { Crop } from "@/features/crops/types/crop.types";

const grid = "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5";

export default function CropsInSeason() {
	const [crops, setCrops] = useState<Crop[] | null>(null);
	const [failed, setFailed] = useState(false);
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		let active = true;
		Promise.all([
			getAllCrops({ isActive: true }),
			getOpenBatches(),
			getAllBatches({ status: "dispatched" }),
			getAllBatches({ status: "delivered" }),
			getAllBatches({ status: "cancelled" }),
		])
			.then(([crops, ...batches]) => {
				if (!active) return;
				if (!crops.success || batches.some((result) => !result.success)) return setFailed(true);
				const cropIds = new Set(
					batches.flatMap(({ data }) => data).map(({ cropId }) =>
						typeof cropId === "string" ? cropId : cropId?._id,
					),
				);
				setCrops(
					crops.data.filter((crop) => crop.isActive && cropIds.has(crop._id)),
				);
			})
			.catch(() => {
				if (active) setFailed(true);
			});
		return () => {
			active = false;
		};
	}, [attempt]);

	return (
		<section aria-labelledby="season-heading" className="border-y border-brand/10 bg-[#faf8ef]">
			<div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
				<h2 id="season-heading" className="flex items-center gap-3 font-heading text-3xl font-semibold tracking-tight text-[#172f21] sm:text-4xl">
					Crops in season
					<Sprout aria-hidden className="size-7 text-brand" />
				</h2>
				<p className="mt-2 mb-7 text-sm text-muted-foreground sm:text-base">
					Explore seasonal harvests from local farmers.
				</p>
				{failed ? (
					<div role="alert" className="flex flex-wrap items-center gap-4">
						We couldn’t load the crops.
						<Button variant="outline" onClick={() => {
							setFailed(false);
							setAttempt((value) => value + 1);
						}}>Try again</Button>
					</div>
				) : !crops ? (
					<div className={grid} role="status">
						<span className="sr-only">Loading crops…</span>
						{Array.from({ length: 5 }, (_, index) => (
							<Skeleton key={index} className="aspect-[4/5] rounded-3xl bg-brand/10" />
						))}
					</div>
				) : crops.length === 0 ? (
					<p role="status">No crops are available right now.</p>
				) : (
					<div className={grid}>
						{crops.map((crop) => (
							<Link key={crop._id} href="/batches" className="group min-w-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
								<Card className="h-full gap-0 rounded-3xl bg-white p-2 ring-brand/10 transition-shadow group-hover:shadow-lg group-hover:ring-brand/40 motion-safe:transition-all motion-safe:group-hover:-translate-y-1">
									<div className="relative">
										<CropThumbnail
											src={crop.image}
											alt={crop.name}
											className="aspect-[4/3] w-full border-0 motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-105"
										/>
										<span className="absolute top-2 left-2 max-w-[85%] truncate rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-brand capitalize">
											{crop.category}
										</span>
										<span className="absolute -bottom-4 right-2 grid size-9 place-items-center rounded-full border-2 border-white bg-[#f5c866] text-[#172f21] transition-colors group-hover:bg-brand group-hover:text-white">
											<ArrowUpRight aria-hidden className="size-4" />
										</span>
									</div>
									<div className="flex flex-1 flex-col gap-2 px-1 pt-5 pb-2 wrap-anywhere sm:px-2">
										<h3 className="text-base leading-tight font-semibold text-[#172f21] sm:text-lg">{crop.name}</h3>
										<p className="mt-auto flex items-start gap-1.5 text-xs leading-5 text-muted-foreground sm:text-sm">
											<CalendarDays aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
											{crop.season}
										</p>
									</div>
								</Card>
							</Link>
						))}
					</div>
				)}
			</div>
		</section>
	);
}
