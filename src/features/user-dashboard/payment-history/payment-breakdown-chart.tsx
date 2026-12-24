"use client";

import { BarChart3 } from "lucide-react";
import {
	Bar,
	BarChart,
	Cell,
	LabelList,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import type { CropSpendDatum } from "./payment-history.types";
import { formatTaka } from "./payment-history-utils";

const CHART_COLORS = [
	"#2f6b3f",
	"#e9a23b",
	"#3f88c5",
	"#d0613f",
	"#8b6bb1",
	"#7a9a65",
];

export function PaymentBreakdownChart({ data }: { data: CropSpendDatum[] }) {
	return (
		<section className="flex flex-col rounded-3xl border border-border bg-card p-5 shadow-sm shadow-brand/5 sm:p-6 md:col-span-2">
			<div>
				<h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
					How you paid
				</h2>
				<p className="mt-1 text-xs text-muted-foreground sm:text-sm">
					Successful payments by crop
				</p>
			</div>

			{data.length === 0 ? (
				<div className="flex flex-1 flex-col items-center justify-center gap-2 py-8 text-center">
					<div className="flex size-10 items-center justify-center rounded-xl bg-secondary text-brand">
						<BarChart3 className="size-5" aria-hidden="true" />
					</div>
					<p className="text-sm font-medium text-muted-foreground">
						No successful payments to chart yet.
					</p>
				</div>
			) : (
				<div
					className="mt-5 w-full"
					style={{ height: Math.max(168, data.length * 42) }}
				>
					<ResponsiveContainer width="100%" height="100%">
						<BarChart
							data={data}
							layout="vertical"
							margin={{ top: 0, right: 68, bottom: 0, left: 0 }}
							barCategoryGap={10}
						>
							<XAxis type="number" hide />
							<YAxis
								type="category"
								dataKey="name"
								width={112}
								axisLine={false}
								tickLine={false}
								tick={{
									fill: "#4b584d",
									fontSize: 12,
									fontWeight: 600,
								}}
							/>
							<Tooltip
								cursor={{ fill: "rgba(36, 92, 58, 0.06)" }}
								contentStyle={{
									borderRadius: 12,
									border: "1px solid #e2e8dd",
									backgroundColor: "#ffffff",
									boxShadow: "0 12px 30px rgba(36, 92, 58, 0.12)",
									fontSize: 12,
								}}
								formatter={(value) => [
									formatTaka(Number(value)),
									"Successful payments",
								]}
							/>
							<Bar
								dataKey="amount"
								radius={[0, 8, 8, 0]}
								barSize={18}
								isAnimationActive={false}
							>
								{data.map((item, index) => (
									<Cell
										key={item.name}
										fill={CHART_COLORS[index % CHART_COLORS.length]}
									/>
								))}
								<LabelList
									dataKey="amount"
									position="right"
									formatter={(value) => formatTaka(Number(value))}
									style={{
										fill: "#4b584d",
										fontSize: 11,
										fontWeight: 600,
									}}
								/>
							</Bar>
						</BarChart>
					</ResponsiveContainer>
				</div>
			)}
		</section>
	);
}
