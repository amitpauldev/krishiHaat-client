"use client";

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
import {
	formatCompactTaka,
	formatTaka,
} from "@/features/user-dashboard/overview/overview-utils";
import type { Amount } from "./get-overview";

export function RevenueChart({
	rows,
	monthly = false,
}: {
	rows: Amount[];
	monthly?: boolean;
}) {
	if (!rows.some((row) => row.amount))
		return (
			<p className="py-20 text-center text-sm text-muted-foreground">
				No revenue recorded for this period.
			</p>
		);
	return (
		<div className="overflow-x-auto">
			<div style={{ minWidth: monthly ? 295 : rows.length * 82 + 55 }}>
				<ResponsiveContainer width="100%" height={245}>
					<BarChart data={rows} margin={{ top: 10, right: 6 }}>
						<CartesianGrid vertical={false} stroke="var(--border)" />
						<XAxis
							dataKey="label"
							axisLine={false}
							tickLine={false}
							fontSize={11}
							interval={0}
							tickMargin={9}
						/>
						<YAxis
							tickFormatter={formatCompactTaka}
							width={53}
							axisLine={false}
							tickLine={false}
							fontSize={11}
						/>
						<Tooltip
							formatter={(value) => [formatTaka(Number(value)), "Revenue"]}
							cursor={{ fill: "var(--secondary)" }}
							contentStyle={{ borderRadius: 14 }}
						/>
						<Bar dataKey="amount" radius={[7, 7, 0, 0]} maxBarSize={48}>
							{rows.map((row, i) => (
								<Cell
									key={row.label}
									fill={
										monthly && i === rows.length - 1
											? "#dd9704"
											: monthly
												? "#397539"
												: "#305f2e"
									}
								/>
							))}
						</Bar>
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}
