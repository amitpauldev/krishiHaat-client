import type { PaymentDisplayStatus } from "./payment-history.types";
import { getPaymentDisplayStatusLabel } from "./payment-history-utils";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<PaymentDisplayStatus, string> = {
	paid: "border-emerald-200 bg-emerald-50 text-emerald-700",
	unpaid: "border-border bg-muted/70 text-muted-foreground",
	refund_pending: "border-amber-200 bg-amber-50 text-amber-700",
	failed: "border-rose-200 bg-rose-50 text-rose-700",
	cancelled: "border-slate-200 bg-slate-100 text-slate-600",
};

export function PaymentStatusBadge({ status }: { status: PaymentDisplayStatus }) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] leading-none font-semibold whitespace-nowrap",
				STATUS_STYLES[status] ?? STATUS_STYLES.unpaid,
			)}
		>
			{getPaymentDisplayStatusLabel(status)}
		</span>
	);
}
