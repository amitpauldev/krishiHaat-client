import { PackageOpen, Truck, CircleCheck, CircleX } from "lucide-react";

const stages = [
	[
		"Open",
		PackageOpen,
		"bg-secondary text-brand",
		"Choose how many kilograms you want and pay to confirm your order.",
	],
	[
		"Dispatched",
		Truck,
		"bg-sky-50 text-sky-800",
		"The farmer group has harvested, packed and sent your produce.",
	],
	[
		"Delivered",
		CircleCheck,
		"bg-emerald-50 text-emerald-800",
		"The group has marked all orders in the batch as delivered.",
	],
	[
		"Cancelled",
		CircleX,
		"bg-rose-50 text-rose-800",
		"If a harvest falls through, the group can cancel an open batch. Paid orders are marked for a refund.",
	],
] as const;

export function HarvestJourney() {
	return (
		<section className="grid items-center gap-7 lg:grid-cols-[4fr_5fr] lg:gap-16">
			<div>
				<h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
					How KrishiHaat works
				</h2>
				<p className="mt-4 max-w-lg leading-7 text-muted-foreground">
					A batch is one farmer group’s offer for an upcoming harvest. It lists
					the crop, price per kilogram, available quantity and expected harvest
					date.
				</p>
				<p className="mt-3 max-w-lg leading-7 text-muted-foreground">
					Once you’ve booked your share, follow its progress in{" "}
					<strong className="font-semibold text-brand">My Orders</strong> on
					your dashboard.
				</p>
			</div>
			<dl className="divide-y rounded-3xl border bg-card px-5 py-2 shadow-sm shadow-brand/5 sm:px-7">
				{stages.map(([status, Icon, color, description]) => (
					<div
						key={status}
						className="grid items-center gap-2 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4"
					>
						<dt
							className={`flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${color}`}
						>
							<Icon aria-hidden className="size-4" />
							{status}
						</dt>
						<dd className="text-sm leading-6">{description}</dd>
					</div>
				))}
			</dl>
		</section>
	);
}
