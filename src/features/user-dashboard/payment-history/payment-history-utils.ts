import type { Order } from "@/features/orders";
import type { PaymentStatus } from "@/features/payments";
import type {
	CropSpendDatum,
	PaymentDisplayStatus,
	PaymentHistoryItem,
	PaymentHistorySummary,
} from "./payment-history.types";

const DISPLAY_STATUS_LABELS: Record<PaymentDisplayStatus, string> = {
	paid: "Paid",
	unpaid: "Unpaid",
	refund_pending: "Refund pending",
	failed: "Failed",
	cancelled: "Cancelled",
};

const currencyFormatter = new Intl.NumberFormat("en-BD", {
	maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat("en-BD", {
	day: "numeric",
	month: "short",
	year: "numeric",
});

export function formatTaka(value: number) {
	return `৳${currencyFormatter.format(Number.isFinite(value) ? value : 0)}`;
}

export function formatPaymentDate(value: string) {
	if (!value) return "—";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "—";
	return dateFormatter.format(date);
}

export function getPaymentDisplayStatus(
	payment: Pick<PaymentHistoryItem, "paymentStatus" | "orderStatus">,
): PaymentDisplayStatus {
	if (payment.paymentStatus === "paid") return "paid";
	if (payment.paymentStatus === "refund_pending") return "refund_pending";
	if (payment.orderStatus === "failed") return "failed";
	if (payment.orderStatus === "cancelled") return "cancelled";
	return "unpaid";
}

export function getPaymentDisplayStatusLabel(status: PaymentDisplayStatus) {
	return DISPLAY_STATUS_LABELS[status] ?? status;
}

export function toPaymentHistoryItem(
	order: Order,
	paymentStatus?: PaymentStatus | null,
): PaymentHistoryItem {
	return {
		orderId: order._id,
		batchTitle: order.batchTitle || "",
		cropName: order.cropName || "",
		farmName: order.farmName || "",
		amount: order.totalAmount,
		tranId: paymentStatus?.tranId || order.tranId || "",
		paymentStatus: paymentStatus?.paymentStatus ?? order.paymentStatus,
		orderStatus: order.status,
		createdAt: order.createdAt,
	};
}

export function buildPaymentHistorySummary(
	payments: PaymentHistoryItem[],
): PaymentHistorySummary {
	const successfulPayments = payments.filter(
		(payment) => payment.paymentStatus === "paid",
	);

	const failedOrCancelledCount = payments.filter(
		(payment) =>
			payment.paymentStatus !== "paid" &&
			(payment.orderStatus === "failed" ||
				payment.orderStatus === "cancelled"),
	).length;

	const totalPaid = successfulPayments.reduce(
		(sum, payment) =>
			sum + (Number.isFinite(payment.amount) ? payment.amount : 0),
		0,
	);

	const spendByCrop = new Map<string, number>();

	for (const payment of successfulPayments) {
		const name =
			(payment.cropName || payment.batchTitle || "Other").trim() || "Other";
		spendByCrop.set(
			name,
			(spendByCrop.get(name) ?? 0) +
				(Number.isFinite(payment.amount) ? payment.amount : 0),
		);
	}

	const sortedSpend = Array.from(spendByCrop, ([name, amount]) => ({
		name,
		amount,
	})).sort((first, second) => second.amount - first.amount);

	let cropSpend: CropSpendDatum[] = sortedSpend;
	const maxChartItems = 5;

	if (sortedSpend.length > maxChartItems) {
		const topItems = sortedSpend.slice(0, maxChartItems - 1);
		const restAmount = sortedSpend
			.slice(maxChartItems - 1)
			.reduce((sum, item) => sum + item.amount, 0);
		cropSpend = [...topItems, { name: "Other crops", amount: restAmount }];
	}

	return {
		successfulCount: successfulPayments.length,
		totalPaid,
		failedOrCancelledCount,
		cropSpend,
	};
}
