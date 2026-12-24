import type {
	Order,
	OrderPaymentStatus,
	OrderStatus,
} from "@/features/orders";
import type { OrderFilter, OrderFilterCounts } from "./my-orders.types";

export const ORDER_FILTERS: ReadonlyArray<{
	value: OrderFilter;
	label: string;
}> = [
	{ value: "all", label: "All" },
	{ value: "pending", label: "Pending" },
	{ value: "confirmed", label: "Confirmed" },
	{ value: "dispatched", label: "Dispatched" },
	{ value: "delivered", label: "Delivered" },
	{ value: "cancelled", label: "Cancelled" },
	{ value: "failed", label: "Failed" },
];

const STATUS_LABELS: Record<OrderStatus, string> = {
	pending: "Pending",
	confirmed: "Confirmed",
	dispatched: "Dispatched",
	delivered: "Delivered",
	failed: "Failed",
	cancelled: "Cancelled",
};

const PAYMENT_LABELS: Record<OrderPaymentStatus, string> = {
	unpaid: "Unpaid",
	paid: "Paid",
	refund_pending: "Refund pending",
};

export function getOrderStatusLabel(status: OrderStatus) {
	return STATUS_LABELS[status] ?? status;
}

export function getPaymentStatusLabel(status: OrderPaymentStatus) {
	return PAYMENT_LABELS[status] ?? status;
}

const numberFormatter = new Intl.NumberFormat("en-BD");
const currencyFormatter = new Intl.NumberFormat("en-BD", {
	maximumFractionDigits: 2,
});
const dateFormatter = new Intl.DateTimeFormat("en-BD", {
	day: "numeric",
	month: "short",
	year: "numeric",
});

export function formatQuantity(value: number) {
	return `${numberFormatter.format(Number.isFinite(value) ? value : 0)} kg`;
}

export function formatTaka(value: number) {
	return `৳${currencyFormatter.format(Number.isFinite(value) ? value : 0)}`;
}

export function formatOrderDate(value: string) {
	if (!value) return "—";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "—";
	return dateFormatter.format(date);
}

export function filterOrders(
	orders: Order[],
	filter: OrderFilter,
	searchQuery: string,
) {
	const query = searchQuery.trim().toLowerCase();

	return orders.filter((order) => {
		if (filter !== "all" && order.status !== filter) {
			return false;
		}

		if (!query) return true;

		return [order.batchTitle, order.cropName, order.farmName].some(
			(field) =>
				typeof field === "string" && field.toLowerCase().includes(query),
		);
	});
}

export function countOrdersByFilter(orders: Order[]): OrderFilterCounts {
	const counts: OrderFilterCounts = {
		all: orders.length,
		pending: 0,
		confirmed: 0,
		dispatched: 0,
		delivered: 0,
		cancelled: 0,
		failed: 0,
	};

	for (const order of orders) {
		if (order.status in counts) {
			counts[order.status] += 1;
		}
	}

	return counts;
}
