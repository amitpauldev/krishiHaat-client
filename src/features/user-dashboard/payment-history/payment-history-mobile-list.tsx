"use client";

import type { PaymentHistoryItem } from "./payment-history.types";
import {
	formatPaymentDate,
	formatTaka,
	getPaymentDisplayStatus,
} from "./payment-history-utils";
import { PaymentStatusBadge } from "./payment-status-badge";
import { TransactionId } from "./transaction-id";

export function PaymentHistoryMobileList({
	payments,
}: {
	payments: PaymentHistoryItem[];
}) {
	return (
		<ul className="space-y-3 md:hidden">
			{payments.map((payment) => {
				const hasDistinctBatchTitle =
					payment.batchTitle && payment.batchTitle !== payment.cropName;

				return (
					<li key={`${payment.orderId}-${payment.tranId}`}>
						<article className="rounded-3xl border border-border bg-card p-4 shadow-sm shadow-brand/5 sm:p-5">
							<div className="flex items-start justify-between gap-3">
								<div className="min-w-0">
									<p className="text-sm leading-snug font-semibold text-foreground">
										{payment.cropName ||
											payment.batchTitle ||
											"Untitled crop"}
									</p>
									{hasDistinctBatchTitle ? (
										<p className="mt-1 text-xs text-muted-foreground">
											{payment.batchTitle}
										</p>
									) : null}
								</div>
								<PaymentStatusBadge
									status={getPaymentDisplayStatus(payment)}
								/>
							</div>

							<dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-secondary/40 px-4 py-3.5 text-sm">
								<div>
									<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
										Amount
									</dt>
									<dd className="mt-1.5 font-semibold text-foreground">
										{formatTaka(payment.amount)}
									</dd>
								</div>
								<div>
									<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
										Date
									</dt>
									<dd className="mt-1.5 font-medium text-foreground">
										{formatPaymentDate(payment.createdAt)}
									</dd>
								</div>
							</dl>

							<div className="mt-3 flex items-start justify-between gap-3">
								<span className="shrink-0 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
									Transaction ID
								</span>
								<TransactionId
									value={payment.tranId}
									wrap
									className="justify-end text-right"
								/>
							</div>
						</article>
					</li>
				);
			})}
		</ul>
	);
}
