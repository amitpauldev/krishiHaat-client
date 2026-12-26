import type { PaymentRecord } from "@/features/payments";

export type Filter = "ALL" | PaymentRecord["status"];
export const labels = {
	ALL: "All",
	VALID: "Valid",
	FAILED: "Failed",
	CANCELLED: "Cancelled",
} satisfies Record<Filter, string>;

export function summarize(rows: PaymentRecord[]) {
	const counts = { ALL: rows.length, VALID: 0, FAILED: 0, CANCELLED: 0 };
	let revenue = 0;
	for (const row of rows) {
		counts[row.status]++;
		if (row.status === "VALID") revenue += row.amount;
	}
	return { counts, revenue };
}

export function filterPayments(rows: PaymentRecord[], filter: Filter) {
	return filter === "ALL" ? rows : rows.filter((row) => row.status === filter);
}
