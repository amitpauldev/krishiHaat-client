import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { OperatorStats } from "@/features/batches";
import { formatCompactTaka, formatTaka } from "@/features/user-dashboard/overview/overview-utils";

const colors = ["#387536", "#df9806", "#a65f32", "#639c88", "#928044", "#536b93"];

export function RevenueCharts({ stats }: { stats: OperatorStats }) {
	const [selected, select] = useState(0);
	const crops = stats.revenueByCrop;
	const active = crops[selected];
	const months = stats.monthlyRevenue.map(item => ({
		...item, label: new Date(item.month + "-01T00:00:00Z").toLocaleString("en", { month: "short", timeZone: "UTC" }),
	}));
	return <div className="grid gap-5 xl:grid-cols-12">
		<section className="min-w-0 rounded-3xl border bg-card p-5 shadow-sm shadow-brand/5 xl:col-span-7">
			<h2 className="font-heading text-xl font-semibold">Monthly revenue</h2>
			<p className="mb-5 text-sm text-muted-foreground">Paid orders over the last 8 months</p>
			{months.some(m => m.amount) ? <ResponsiveContainer width="100%" height={220}>
				<BarChart data={months} margin={{ top: 8, right: 4 }}>
					<CartesianGrid vertical={false} stroke="var(--border)" />
					<XAxis dataKey="label" axisLine={false} tickLine={false} fontSize={11} />
					<YAxis tickFormatter={formatCompactTaka} width={48} axisLine={false} tickLine={false} fontSize={11} />
					<Tooltip formatter={value => [formatTaka(Number(value)), "Revenue"]} cursor={{ fill: "var(--secondary)" }} />
					<Bar dataKey="amount" radius={[6,6,0,0]} maxBarSize={36}>
						{months.map((m,i) => <Cell key={m.month} fill={colors[Number(i === months.length - 1)]} />)}
					</Bar>
				</BarChart>
			</ResponsiveContainer> : <p className="py-16 text-center text-sm text-muted-foreground">No paid orders in the last 8 months.</p>}
		</section>
		<section className="min-w-0 rounded-3xl border bg-card p-5 shadow-sm shadow-brand/5 xl:col-span-5">
			<h2 className="font-heading text-xl font-semibold">Revenue by crop</h2>
			<p className="text-sm text-muted-foreground">All time · Select a crop to explore</p>
			{active ? <div className="mt-4 flex flex-wrap items-center gap-3">
				<div className="relative mx-auto w-44">
					<PieChart width={176} height={200}>
						<Pie data={crops} dataKey="amount" nameKey="crop" innerRadius={58} outerRadius={82}
							paddingAngle={2} cornerRadius={4} onMouseEnter={(_, i) => select(i)} onClick={(_, i) => select(i)}>
							{crops.map((c,i) => <Cell key={c.crop} fill={colors[i % colors.length]} opacity={i === selected ? 1 : 0.4} />)}
						</Pie>
					</PieChart>
					<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-9 text-center">
						<strong className="font-heading">{formatCompactTaka(active.amount)}</strong>
						<span className="w-full truncate text-xs">{active.crop}</span>
					</div>
				</div>
				<div className="max-h-52 min-w-0 flex-[1_1_180px] overflow-auto">
					{crops.map((c,i) => <button key={c.crop} type="button" aria-pressed={selected === i}
						onClick={() => select(i)} onFocus={() => select(i)}
						className="flex w-full items-center gap-2 rounded-xl p-2 text-left text-xs hover:bg-secondary aria-pressed:bg-secondary">
						<span className="size-2.5 shrink-0 rounded-full" style={{ background: colors[i % colors.length] }} />
						<span className="flex-1 break-words">{c.crop}</span>
						<strong>{formatTaka(c.amount)}</strong>
						<span>{Math.round(c.amount / stats.totalRevenue * 100)}%</span>
					</button>)}
				</div>
			</div> : <p className="py-16 text-center text-sm text-muted-foreground">No crop revenue yet.</p>}
		</section>
	</div>;
}
