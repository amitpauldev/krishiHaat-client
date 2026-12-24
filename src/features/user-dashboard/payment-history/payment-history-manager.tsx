"use client";

import Link from "next/link";
import { ReceiptText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PaymentBreakdownChart } from "./payment-breakdown-chart";
import { PaymentHistoryEmpty } from "./payment-history-empty";
import { PaymentHistoryLoadError } from "./payment-history-load-error";
import { PaymentHistoryLoading } from "./payment-history-loading";
import { PaymentHistoryMobileList } from "./payment-history-mobile-list";
import { PaymentHistoryTable } from "./payment-history-table";
import { formatTaka } from "./payment-history-utils";
import { PaymentStatCard } from "./payment-stat-card";
import { usePaymentHistory } from "./use-payment-history";

export function PaymentHistoryManager() {
	const { payments, summary, hasSession, isLoading, loadError, onRetry } =
		usePaymentHistory();

	return (
		<section className="space-y-6">
			<header>
				<h1 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">
					Payment history
				</h1>
				<p className="mt-2 text-sm text-muted-foreground sm:text-base">
					Every SSLCommerz transaction on your account, including failed and
					cancelled tries.
				</p>
			</header>

			{isLoading ? (
				<PaymentHistoryLoading />
			) : !hasSession ? (
				<div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-sm shadow-brand/5">
					<div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
						<ReceiptText className="size-7" aria-hidden="true" />
					</div>
					<h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
						Sign in to view your payments
					</h2>
					<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
						Sign in with your buyer account to review your transaction history.
					</p>
					<Button
						render={
							<Link href="/login?callbackURL=%2Fdashboard%2Fuser%2Fpayments" />
						}
						nativeButton={false}
						className="mt-6 h-11 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-light"
					>
						Sign in
					</Button>
				</div>
			) : loadError ? (
				<PaymentHistoryLoadError message={loadError} onRetry={onRetry} />
			) : payments.length === 0 ? (
				<PaymentHistoryEmpty />
			) : (
				<>
					<div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-4">
						<PaymentStatCard
							label="Successful payments"
							value={summary.successfulCount}
							caption={`${formatTaka(summary.totalPaid)} paid`}
						/>
						<PaymentStatCard
							label="Failed or cancelled"
							value={summary.failedOrCancelledCount}
							caption="No money was taken"
						/>
						<PaymentBreakdownChart data={summary.cropSpend} />
					</div>

					<PaymentHistoryTable payments={payments} />
					<PaymentHistoryMobileList payments={payments} />
				</>
			)}
		</section>
	);
}
