import type { MostBoughtCrop } from "./overview.types";
import { formatKg } from "./overview-utils";

export function MostBoughtCropsCard({ crops }: { crops: MostBoughtCrop[] }) {
	const maxKg = crops.reduce((max, crop) => Math.max(max, crop.kg), 0);

	return (
		<section className="rounded-3xl border border-border bg-card p-5 shadow-sm shadow-brand/5 sm:p-6">
			<h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
				Most bought crops
			</h2>
			<p className="mt-1 text-xs text-muted-foreground sm:text-sm">
				By kg, paid orders
			</p>

			{crops.length === 0 ? (
				<p className="mt-6 text-sm text-muted-foreground">
					No paid orders yet.
				</p>
			) : (
				<ul className="mt-5 space-y-4">
					{crops.map((crop) => {
						const width =
							maxKg > 0
								? Math.max(4, Math.round((crop.kg / maxKg) * 100))
								: 0;

						return (
							<li key={crop.name}>
								<div className="flex items-baseline justify-between gap-3 text-sm">
									<span className="truncate font-medium text-foreground">
										{crop.name}
									</span>
									<span className="shrink-0 font-semibold text-foreground">
										{formatKg(crop.kg)}
									</span>
								</div>
								<div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#eef1e8]">
									<div
										className="h-full rounded-full"
										style={{
											width: `${width}%`,
											backgroundColor: crop.color,
										}}
									/>
								</div>
							</li>
						);
					})}
				</ul>
			)}
		</section>
	);
}
