"use client";

import { useState } from "react";
import { Wallet, ReceiptText, CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatTaka } from "@/features/user-dashboard/overview/overview-utils";
import { useTransactions } from "./use-transactions";
import {
	filterPayments,
	labels,
	summarize,
	type Filter,
} from "./transaction-utils";
import { TransactionsTable } from "./transactions-table";

export function TransactionsManager() {
	const { rows, error, retry } = useTransactions();
	const [filter, setFilter] = useState<Filter>("ALL");
	const { counts, revenue } = summarize(rows ?? []);
	const visible = filterPayments(rows ?? [], filter);
	const stats = [
		["Total valid revenue", formatTaka(revenue), Wallet],
		["Transactions", counts.ALL, ReceiptText],
		["Failed or cancelled", counts.FAILED + counts.CANCELLED, CircleAlert],
	] as const;
	return (
		<section className="space-y-6">
			<header className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
						Transactions
					</h1>
					<p className="mt-1 text-sm text-muted-foreground">
						All recorded SSLCommerz payments across the platform.
					</p>
				</div>
				{rows && (
					<div
						role="group"
						aria-label="Filter transactions by status"
						className="flex flex-wrap gap-1 rounded-2xl border bg-card p-1 sm:rounded-full"
					>
						{(Object.keys(labels) as Filter[]).map((key) => (
							<button
								key={key}
								type="button"
								aria-pressed={filter === key}
								onClick={() => setFilter(key)}
								className="rounded-full px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary aria-pressed:bg-brand aria-pressed:text-white"
							>
								{labels[key]}{" "}
								<span className="ml-1 tabular-nums opacity-80">
									{counts[key]}
								</span>
							</button>
						))}
					</div>
				)}
			</header>
			{error ? (
				<div
					role="alert"
					className="space-y-4 rounded-3xl border bg-card p-10 text-center"
				>
					<p>{error}</p>
					<Button onClick={retry}>Try again</Button>
				</div>
			) : !rows ? (
				<div role="status" className="animate-pulse space-y-5">
					<span className="sr-only">Loading transactions</span>
					<div className="h-28 rounded-3xl bg-muted" />
					<div className="h-72 rounded-3xl bg-muted" />
				</div>
			) : (
				<>
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
						{stats.map(([label, value, Icon]) => {
							const featured = Icon === Wallet;
							return (
								<article
									key={label}
									className={`rounded-3xl border p-4 shadow-sm shadow-brand/5 sm:p-5 ${featured ? "col-span-2 border-brand bg-brand text-white sm:col-span-1" : "bg-card"}`}
								>
									<h2 className="flex items-center justify-between gap-1 text-xs font-medium sm:text-sm">
										{label}
										<Icon
											aria-hidden
											className={`size-8 shrink-0 rounded-full p-2 ${featured ? "bg-white/10 text-harvest" : "bg-secondary text-brand"}`}
										/>
									</h2>
									<p
										className={`mt-1 font-heading text-2xl font-semibold tracking-tight wrap-anywhere sm:text-3xl ${featured ? "text-harvest" : ""}`}
									>
										{value}
									</p>
								</article>
							);
						})}
					</div>
					<div className="overflow-hidden rounded-3xl border bg-card shadow-sm shadow-brand/5">
						{visible.length ? (
							<TransactionsTable rows={visible} />
						) : (
							<p
								role="status"
								className="py-16 text-center text-sm text-muted-foreground"
							>
								{counts.ALL
									? `No ${labels[filter].toLowerCase()} transactions.`
									: "No transactions recorded yet."}
							</p>
						)}
					</div>
				</>
			)}
		</section>
	);
}
