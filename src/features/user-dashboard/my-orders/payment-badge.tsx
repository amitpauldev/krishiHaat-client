import type { OrderPaymentStatus } from "@/features/orders";
import { cn } from "@/lib/utils";
import { getPaymentStatusLabel } from "./order-utils";

const PAYMENT_STYLES: Record<OrderPaymentStatus, string> = {
	paid: "border-brand bg-brand text-white",
	unpaid: "border-border bg-card text-muted-foreground",
	refund_pending: "border-amber-200 bg-amber-50 text-amber-700",
};

export function PaymentBadge({ status }: { status: OrderPaymentStatus }) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] leading-none font-semibold whitespace-nowrap",
				PAYMENT_STYLES[status] ?? PAYMENT_STYLES.unpaid,
			)}
		>
			{getPaymentStatusLabel(status)}
		</span>
	);
}
