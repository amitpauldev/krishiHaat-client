"use client";

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import type { PaymentHistoryItem } from "./payment-history.types";
import {
	formatPaymentDate,
	formatTaka,
	getPaymentDisplayStatus,
} from "./payment-history-utils";
import { PaymentStatusBadge } from "./payment-status-badge";
import { TransactionId } from "./transaction-id";

export function PaymentHistoryTable({
	payments,
}: {
	payments: PaymentHistoryItem[];
}) {
	return (
		<div className="hidden overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-brand/5 md:block">
			<Table className="min-w-[760px] border-collapse text-left">
				<TableHeader className="bg-[#f3f6ed] [&_tr]:border-0">
					<TableRow className="border-0 hover:bg-transparent">
						<TableHead className="h-auto px-5 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Crop
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Amount
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Transaction ID
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Status
						</TableHead>
						<TableHead className="h-auto px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
							Date
						</TableHead>
					</TableRow>
				</TableHeader>

				<TableBody>
					{payments.map((payment) => {
						const hasDistinctBatchTitle =
							payment.batchTitle &&
							payment.batchTitle !== payment.cropName;

						return (
							<TableRow
								key={`${payment.orderId}-${payment.tranId}`}
								className="border-border/80 align-middle transition-colors hover:bg-secondary/20"
							>
								<TableCell className="px-5 py-4">
									<div className="min-w-0">
										<p className="text-sm font-semibold text-foreground">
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
								</TableCell>
								<TableCell className="px-4 py-4 text-sm font-semibold whitespace-nowrap text-foreground">
									{formatTaka(payment.amount)}
								</TableCell>
								<TableCell className="max-w-55 px-4 py-4">
									<TransactionId value={payment.tranId} />
								</TableCell>
								<TableCell className="px-4 py-4">
									<PaymentStatusBadge
										status={getPaymentDisplayStatus(payment)}
									/>
								</TableCell>
								<TableCell className="px-4 py-4 text-sm whitespace-nowrap text-foreground">
									{formatPaymentDate(payment.createdAt)}
								</TableCell>
							</TableRow>
						);
					})}
				</TableBody>
			</Table>
		</div>
	);
}
