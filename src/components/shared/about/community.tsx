import { ShoppingBasket, Tractor, ShieldCheck } from "lucide-react";

const roles = [
	{
		name: "Buyers",
		bangla: "ক্রেতা",
		icon: ShoppingBasket,
		tasks: [
			"Compare open batches by crop and location.",
			"Reserve the quantity you need.",
			"Pay through SSLCommerz.",
			"Track orders and review payments.",
		],
	},
	{
		name: "Farmer groups",
		bangla: "কৃষক দল",
		icon: Tractor,
		tasks: [
			"Get verified by the KrishiHaat team.",
			"Set prices and harvest dates.",
			"Monitor bookings for each batch.",
			"Pack and dispatch orders, then confirm delivery.",
		],
	},
	{
		name: "KrishiHaat team",
		bangla: "অ্যাডমিন",
		icon: ShieldCheck,
		tasks: [
			"Verify farmer groups.",
			"Keep the crop catalog up to date.",
			"Review batches and transactions.",
			"Track sales across the marketplace.",
		],
	},
];

export function Community() {
	return (
		<section>
			<h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
				Who does what
			</h2>
			<div className="mt-6 grid gap-5 md:grid-cols-3">
				{roles.map(({ name, bangla, icon: Icon, tasks }) => (
					<article
						key={name}
						className="rounded-3xl border bg-card p-6 shadow-sm shadow-brand/5 lg:p-8"
					>
						<div className="flex items-center justify-between gap-2">
							<div>
								<p lang="bn" className="text-sm font-medium text-brand">
									{bangla}
								</p>
								<h3 className="mt-1 font-heading text-2xl font-semibold tracking-tight">
									{name}
								</h3>
							</div>
							<Icon
								aria-hidden
								className="size-12 shrink-0 rounded-2xl bg-secondary p-3 text-brand"
							/>
						</div>
						<ul className="mt-5 list-disc space-y-2 border-t pt-5 pl-5 text-sm leading-6 marker:text-harvest">
							{tasks.map((task) => (
								<li key={task} className="pl-1">
									{task}
								</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</section>
	);
}
