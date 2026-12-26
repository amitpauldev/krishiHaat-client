import Image from "next/image";
import { Package } from "lucide-react";
import type { NextHarvest } from "./overview.types";
import { formatKg, formatOverviewDate } from "./overview-utils";

export function NextHarvestCard({ nextHarvest }: { nextHarvest: NextHarvest }) {
	const { order, daysToHarvest } = nextHarvest;

	return (
		<section className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-4 shadow-sm shadow-brand/5 sm:flex-row sm:items-center sm:justify-between sm:p-5">
			<div className="flex min-w-0 items-center gap-4">
				<div className="flex size-18 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-secondary/70">
					{order.image ? (
						<Image
							src={order.image}
							alt={order.batchTitle || order.cropName || "Upcoming harvest"}
							width={72}
							height={72}
							unoptimized
							className="size-full object-cover"
						/>
					) : (
						<Package className="size-6 text-brand" aria-hidden="true" />
					)}
				</div>

				<div className="min-w-0">
					<p className="text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
						Next harvest
					</p>
					<h2 className="mt-1 font-heading text-xl leading-snug font-semibold tracking-tight text-foreground sm:text-2xl">
						{order.batchTitle || order.cropName || "Upcoming batch"}
					</h2>
					<p className="mt-1.5 text-sm text-muted-foreground">
						{formatKg(order.quantityKg)} from {order.farmName || "your farm"},
						harvest on {formatOverviewDate(order.harvestDate)}
					</p>
				</div>
			</div>

			<div className="flex shrink-0 items-center justify-center self-start rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-center sm:self-center">
				{daysToHarvest === 0 ? (
					<p className="font-heading text-lg font-semibold text-[#9a6500]">
						Today
					</p>
				) : (
					<div>
						<p className="font-heading text-2xl leading-none font-semibold text-[#9a6500]">
							{daysToHarvest}
						</p>
						<p className="mt-1 text-[11px] font-medium text-[#9a6500]/80">
							{daysToHarvest === 1 ? "day to go" : "days to go"}
						</p>
					</div>
				)}
			</div>
		</section>
	);
}
