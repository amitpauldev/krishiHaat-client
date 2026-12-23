import {
	CalendarDays,
	MapPin,
	Package,
	Truck,
	Wallet,
	Weight,
} from "lucide-react";
import type { Batch } from "@/features/batches";

function formatDate(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "To be announced";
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

export function BatchFacts({ batch }: { batch: Batch }) {
	const facts = [
		{ label: "District", value: batch.district, icon: MapPin },
		{ label: "Harvest date", value: formatDate(batch.harvestDate), icon: CalendarDays },
		{ label: "Minimum order", value: `${batch.minOrderKg} kg`, icon: Weight },
		{
			label: "Delivery charge",
			value: formatPrice(batch.deliveryCharge),
			icon: Truck,
		},
		{ label: "Total offered", value: `${batch.totalKg} kg`, icon: Package },
		{ label: "Price per kg", value: formatPrice(batch.pricePerKg), icon: Wallet },
	];

	return (
		<section aria-label="Batch details" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
			{facts.map(({ label, value, icon: Icon }) => (
				<div
					key={label}
					className="rounded-2xl border border-[#e2e8dd] bg-white p-4 shadow-sm shadow-brand/5"
				>
					<div className="flex items-center gap-2 text-xs text-muted-foreground">
						<Icon className="size-4 text-brand" aria-hidden="true" />
						{label}
					</div>
					<p className="mt-2 text-sm font-semibold text-foreground">{value}</p>
				</div>
			))}
		</section>
	);
}
