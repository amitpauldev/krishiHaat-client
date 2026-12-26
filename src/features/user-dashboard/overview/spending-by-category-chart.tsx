"use client";

import { ChartPie } from "lucide-react";
import {
	Cell,
	Pie,
	PieChart,
	ResponsiveContainer,
	Tooltip,
} from "recharts";
import type { CategorySpendSlice } from "./overview.types";
import { formatTaka } from "./overview-utils";

export function SpendingByCategoryChart({
	slices,
	totalSpent,
}: {
	slices: CategorySpendSlice[];
	totalSpent: number;
}) {
	return (
		<section className="flex flex-col rounded-3xl border border-border bg-card p-5 shadow-sm shadow-brand/5 sm:p-6 lg:col-span-2">
			<div>
				<h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
					Spending by category
				</h2>
				<p className="mt-1 text-xs text-muted-foreground sm:text-sm">
					Hover or tap a slice to see the amount
				</p>
			</div>

			{slices.length === 0 ? (
				<div className="flex min-h-[220px] flex-1 flex-col items-center justify-center gap-2 text-center">
					<div className="flex size-10 items-center justify-center rounded-xl bg-secondary text-brand">
						<ChartPie className="size-5" aria-hidden="true" />
					</div>
					<p className="text-sm font-medium text-muted-foreground">
						No paid orders to break down yet.
					</p>
				</div>
			) : (
				<div className="mt-4 flex flex-1 flex-col items-center gap-5 2xl:flex-row 2xl:justify-center">
					<div className="relative h-44 w-44 shrink-0">
						<ResponsiveContainer width="100%" height="100%">
							<PieChart>
								<Pie
									data={slices}
									dataKey="amount"
									nameKey="name"
									innerRadius={56}
									outerRadius={80}
									paddingAngle={2}
									stroke="#ffffff"
									strokeWidth={2}
									isAnimationActive={false}
								>
									{slices.map((slice) => (
										<Cell key={slice.name} fill={slice.color} />
									))}
								</Pie>
								<Tooltip
									formatter={(value) => [formatTaka(Number(value)), "Spent"]}
									contentStyle={{
										borderRadius: 12,
										border: "1px solid #e2e8dd",
										backgroundColor: "#ffffff",
										boxShadow: "0 12px 30px rgba(36, 92, 58, 0.12)",
										fontSize: 12,
									}}
								/>
							</PieChart>
						</ResponsiveContainer>
						<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
							<p className="font-heading text-xl font-semibold tracking-tight text-foreground">
								{formatTaka(totalSpent)}
							</p>
							<p className="mt-0.5 text-[11px] text-muted-foreground">
								total spent
							</p>
						</div>
					</div>

					<ul className="w-full min-w-0 space-y-2.5 2xl:flex-1">
						{slices.map((slice) => (
							<li
								key={slice.name}
								className="flex items-center gap-2 text-xs"
							>
								<span
									className="size-2.5 shrink-0 rounded-sm"
									style={{ backgroundColor: slice.color }}
									aria-hidden="true"
								/>
								<span className="min-w-0 flex-1 truncate font-medium text-foreground">
									{slice.name}
								</span>
								<span className="shrink-0 font-semibold tabular-nums text-foreground">
									{formatTaka(slice.amount)}
								</span>
								<span className="w-8 shrink-0 text-right tabular-nums text-muted-foreground">
									{slice.percentage}%
								</span>
							</li>
						))}
					</ul>
				</div>
			)}
		</section>
	);
}
