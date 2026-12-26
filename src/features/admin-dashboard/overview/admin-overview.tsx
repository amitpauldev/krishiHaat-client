import { Layers, Tractor, Users, Wallet } from "lucide-react";
import { formatTaka } from "@/features/user-dashboard/overview/overview-utils";
import { getOverview, type Count } from "./get-overview";
import { RevenueChart } from "./revenue-chart";

const panel =
	"min-w-0 rounded-3xl border bg-card p-5 shadow-sm shadow-brand/5 sm:p-6";
const heading = "font-heading text-xl font-semibold tracking-tight";
const colors: Record<string, string> = {
	open: "#e09a05",
	confirmed: "#e09a05",
	dispatched: "#217cb0",
	delivered: "#397539",
	cancelled: "#bf4231",
	failed: "#879584",
	pending: "#9670ae",
};

function Breakdown({ title, rows }: { title: string; rows: Count[] }) {
	const total = rows.reduce((sum, row) => sum + row.count, 0);
	return (
		<section className={panel}>
			<h2 className={heading}>{title}</h2>
			{total ? (
				<>
					<div
						className="my-4 flex h-3 gap-0.5 overflow-hidden rounded-full"
						aria-hidden
					>
						{rows.map((row) => (
							<div
								key={row._id}
								style={{ flex: row.count, background: colors[row._id] }}
							/>
						))}
					</div>
					<ul className="grid grid-cols-2 gap-x-5 gap-y-2 text-xs sm:text-sm">
						{rows.map((row) => (
							<li key={row._id} className="flex items-center gap-2 capitalize">
								<span
									className="size-2.5 rounded-sm"
									style={{ background: colors[row._id] }}
								/>
								{row._id}
								<strong className="ml-auto">{row.count}</strong>
							</li>
						))}
					</ul>
				</>
			) : (
				<p className="mt-4 text-sm text-muted-foreground">No records yet.</p>
			)}
		</section>
	);
}

export async function AdminOverview() {
	const data = await getOverview();
	const cards = [
		["Total users", data.totalUsers, Users, ""],
		[
			"Total operators",
			data.operators,
			Tractor,
			data.waiting + " awaiting verification",
		],
		["Total batches", data.totalBatches, Layers, ""],
		[
			"Total revenue",
			formatTaka(data.totalRevenue),
			Wallet,
			"All valid payments",
		],
	] as const;
	return (
		<div className="space-y-5">
			<h1 className="sr-only">Admin overview</h1>
			<div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
				{cards.map(([label, value, Icon, note]) => {
					const featured = Icon === Wallet;
					return (
						<section
							key={label}
							className={`rounded-3xl border p-4 shadow-sm shadow-brand/5 sm:p-5 ${featured ? "border-brand bg-brand text-white" : "bg-card"}`}
						>
							<h2 className="flex items-center justify-between gap-1 text-xs font-medium sm:text-sm">
								{label}
								<Icon
									className={`size-7 shrink-0 rounded-full p-1.5 sm:size-9 sm:p-2 ${featured ? "bg-white/10 text-harvest" : "bg-secondary text-brand"}`}
								/>
							</h2>
							<p
								className={`mt-2 font-heading text-xl font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-3xl ${featured ? "text-harvest" : ""}`}
							>
								{value}
							</p>
							{note && (
								<p
									className={`mt-1 text-xs ${featured ? "text-white/85" : "text-muted-foreground"}`}
								>
									{note}
								</p>
							)}
						</section>
					);
				})}
			</div>
			<div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
				<section className={panel}>
					<h2 className={heading}>Revenue by crop category</h2>
					<p className="mb-4 text-sm text-muted-foreground">
						All-time revenue from valid payments
					</p>
					<RevenueChart rows={data.categories} />
				</section>
				<section className={panel}>
					<h2 className={heading}>Top farmer groups</h2>
					<p className="text-sm text-muted-foreground">
						Ranked by all-time revenue
					</p>
					<ol className="mt-3 divide-y">
						{data.farms.map((farm, i) => (
							<li
								key={i}
								className="flex items-center gap-3 py-3 text-sm font-medium"
							>
								<span className="grid size-8 shrink-0 place-items-center rounded-full bg-harvest/20 font-heading font-semibold text-amber-900">
									{i + 1}
								</span>
								<span className="min-w-0 break-words">{farm.label}</span>
								<strong className="ml-auto tabular-nums text-brand">
									{formatTaka(farm.amount)}
								</strong>
							</li>
						))}
					</ol>
					{!data.farms.length && (
						<p className="py-10 text-center text-sm text-muted-foreground">
							No paid sales yet.
						</p>
					)}
				</section>
				<section className={panel}>
					<h2 className={heading}>Monthly revenue</h2>
					<p className="mb-4 text-sm text-muted-foreground">
						Last 8 months · Current month in gold
					</p>
					<RevenueChart rows={data.months} monthly />
				</section>
				<div className="grid gap-5">
					<Breakdown title="Orders by status" rows={data.orders} />
					<Breakdown title="Batches by status" rows={data.batches} />
				</div>
			</div>
		</div>
	);
}
