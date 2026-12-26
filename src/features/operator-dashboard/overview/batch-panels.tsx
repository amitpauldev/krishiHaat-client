import Link from "next/link";
import type { OperatorStats } from "@/features/batches";
import { formatKg, formatOverviewDate } from "@/features/user-dashboard/overview/overview-utils";

export function BatchPanels({ stats }: { stats: OperatorStats }) {
	const sold = stats.kgSoldByBatch;
	return <div className="grid gap-5 lg:grid-cols-5">
		<section className="min-w-0 rounded-3xl border bg-card p-5 lg:col-span-2">
			<h2 className="font-heading text-xl font-semibold">Kg sold per batch</h2>
			<p className="text-sm text-muted-foreground">Top batches by paid quantity</p>
			{sold.map((b,i) => <div key={b._id} className="mt-5">
				<div className="flex justify-between gap-3 text-sm"><span className="break-words">{b.title}</span><strong className="shrink-0">{formatKg(b.kg)}</strong></div>
				<div className="mt-2 h-2 rounded-full bg-secondary">
					<div className={`h-full rounded-full ${i ? "bg-harvest" : "bg-brand"}`} style={{ width: b.kg / sold[0].kg * 100 + "%" }} />
				</div>
			</div>)}
			{!sold.length && <p className="py-10 text-center text-sm text-muted-foreground">No sales yet.</p>}
		</section>
		<section className="min-w-0 rounded-3xl border bg-card p-5 lg:col-span-3">
			<div className="flex items-center justify-between">
				<h2 className="font-heading text-xl font-semibold">Open batches</h2>
				<Link href="/dashboard/operator/my-batches" className="text-sm font-semibold text-brand hover:underline">View all →</Link>
			</div>
			<p className="text-sm text-muted-foreground">Booking progress by harvest date</p>
			{stats.openBatchDetails.slice(0,5).map(b => {
				const percent = Math.round(100 * (1 - b.availableKg / b.totalKg));
				return <div key={b._id} className="mt-5">
					<div className="flex justify-between gap-3 text-sm font-semibold"><span>{b.title}</span><span>{percent}%</span></div>
					<div className="my-2 h-2 rounded-full bg-secondary"><div className="h-full rounded-full bg-brand" style={{ width: percent + "%" }} /></div>
					<div className="flex flex-wrap justify-between gap-1 text-xs text-muted-foreground">
						<span>Harvest {formatOverviewDate(b.harvestDate)}</span>
						<span>{formatKg(b.availableKg)} of {formatKg(b.totalKg)} available</span>
					</div>
				</div>;
			})}
			{!stats.openBatches && <p className="py-10 text-center text-sm text-muted-foreground">No open batches right now.</p>}
		</section>
	</div>;
}
