import { Button } from "@/components/ui/button";
import type { Batch } from "@/features/batches";

function formatPrice(value: number) {
	return `৳${new Intl.NumberFormat("en-BD", {
		maximumFractionDigits: 2,
	}).format(value)}`;
}

export function BatchPriceCard({ batch }: { batch: Batch }) {
	const bookedKg = Math.max(0, batch.totalKg - batch.availableKg);
	const availableKg = Math.max(0, batch.availableKg);
	const bookedPercent =
		batch.totalKg > 0
			? Math.min(100, Math.max(0, (bookedKg / batch.totalKg) * 100))
			: 0;

	return (
		<section className="rounded-3xl border border-[#dce4d0] bg-white p-5 shadow-sm shadow-brand/5 sm:p-6">
			<p className="text-xs font-medium text-muted-foreground">Price per kg</p>
			<p className="mt-1 font-heading text-4xl leading-none font-semibold tracking-tight text-foreground sm:text-5xl">
				{formatPrice(batch.pricePerKg)}
			</p>

			<div className="mt-5">
				<div
					className="h-2.5 overflow-hidden rounded-full bg-[#e1e9d8]"
					role="progressbar"
					aria-label="Batch quantity booked"
					aria-valuemin={0}
					aria-valuemax={batch.totalKg}
					aria-valuenow={bookedKg}
				>
					<div
						className="h-full rounded-full bg-harvest transition-[width]"
						style={{ width: `${bookedPercent}%` }}
					/>
				</div>
				<div className="mt-2 flex justify-between gap-3 text-xs text-muted-foreground">
					<span>{bookedKg} kg booked</span>
					<span>{availableKg} kg left</span>
				</div>
			</div>

			<Button
				type="button"
				className="mt-5 h-11 w-full rounded-full bg-harvest font-semibold text-foreground shadow-sm shadow-harvest/20 hover:bg-harvest/85"
			>
				Pre-order now
			</Button>
			<p className="mt-2 text-center text-[11px] text-muted-foreground">
				No payment is collected on this page.
			</p>
		</section>
	);
}
