"use client";

import { ChartColumn } from "lucide-react";
import {
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import type { MonthlySpendingPoint } from "./overview.types";
import { formatCompactTaka, formatTaka } from "./overview-utils";

export function MonthlySpendingChart({
	data,
}: {
	data: MonthlySpendingPoint[];
}) {
	const hasSpending = data.some((point) => point.amount > 0);

	return (
		<section className="rounded-3xl border border-border bg-card p-5 shadow-sm shadow-brand/5 sm:p-6 lg:col-span-3">
			<div>
				<h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
					Monthly spending
				</h2>
				<p className="mt-1 text-xs text-muted-foreground sm:text-sm">
					Paid pre-orders over the last 8 months. This month is in yellow.
				</p>
			</div>

			{!hasSpending ? (
				<div className="flex min-h-[240px] flex-col items-center justify-center gap-2 text-center">
					<div className="flex size-10 items-center justify-center rounded-xl bg-secondary text-brand">
						<ChartColumn className="size-5" aria-hidden="true" />
					</div>
					<p className="text-sm font-medium text-muted-foreground">
						No paid pre-orders in the last 8 months.
					</p>
				</div>
			) : (
				<div className="mt-4 h-[250px] w-full">
					<ResponsiveContainer width="100%" height="100%">
						<BarChart
							data={data}
							margin={{ top: 10, right: 8, bottom: 0, left: 0 }}
						>
							<CartesianGrid vertical={false} stroke="#e9ede4" />
							<XAxis
								dataKey="month"
								axisLine={false}
								tickLine={false}
								tick={{ fill: "#687568", fontSize: 12 }}
								dy={8}
							/>
							<YAxis
								axisLine={false}
								tickLine={false}
								tickFormatter={(value) => formatCompactTaka(Number(value))}
								tick={{ fill: "#687568", fontSize: 11 }}
								width={52}
								allowDecimals={false}
							/>
							<Tooltip
								cursor={{ fill: "rgba(36, 92, 58, 0.05)" }}
								contentStyle={{
									borderRadius: 12,
									border: "1px solid #e2e8dd",
									backgroundColor: "#ffffff",
									boxShadow: "0 12px 30px rgba(36, 92, 58, 0.12)",
									fontSize: 12,
								}}
								formatter={(value) => [formatTaka(Number(value)), "Paid"]}
							/>
							<Bar
								dataKey="amount"
								radius={[6, 6, 0, 0]}
								maxBarSize={34}
								isAnimationActive={false}
							>
								{data.map((point, index) => (
									<Cell
										key={`${point.month}-${index}`}
										fill={point.isCurrentMonth ? "#e9a23b" : "#2f6b3f"}
									/>
								))}
							</Bar>
						</BarChart>
					</ResponsiveContainer>
				</div>
			)}
		</section>
	);
}
