import type { Order, OrderStatus } from "@/features/orders";
import type {
	CategorySpendSlice,
	MonthlySpendingPoint,
	MostBoughtCrop,
	NextHarvest,
	StatusBreakdownItem,
	UserOverviewData,
} from "./overview.types";

const numberFormatter = new Intl.NumberFormat("en-BD");
const currencyFormatter = new Intl.NumberFormat("en-BD", {
	maximumFractionDigits: 2,
});
const dateFormatter = new Intl.DateTimeFormat("en-BD", {
	day: "numeric",
	month: "short",
	year: "numeric",
});
const monthFormatter = new Intl.DateTimeFormat("en-US", {
	month: "short",
});

const STATUS_LABELS: Record<OrderStatus, string> = {
	pending: "Pending",
	confirmed: "Confirmed",
	dispatched: "Dispatched",
	delivered: "Delivered",
	cancelled: "Cancelled",
	failed: "Failed",
};

const STATUS_COLORS: Record<OrderStatus, string> = {
	pending: "#c9a227",
	confirmed: "#e9a23b",
	dispatched: "#3f88c5",
	delivered: "#2f6b3f",
	cancelled: "#d0613f",
	failed: "#9aa39a",
};

const STATUS_DISPLAY_ORDER: OrderStatus[] = [
	"pending",
	"confirmed",
	"dispatched",
	"delivered",
	"cancelled",
	"failed",
];

const CATEGORY_COLORS: Record<string, string> = {
	"Rice & Grain": "#a56a3f",
	Fruit: "#e9a23b",
	Fish: "#3f88c5",
	Vegetable: "#2f6b3f",
	Spice: "#d0613f",
	"Honey & Dairy": "#8b6bb1",
	Pulse: "#7a9a65",
	Oilseed: "#c9a227",
	"Cash Crop": "#4c8c7a",
	Other: "#9aa39a",
};

const FALLBACK_CATEGORY_COLORS = [
	"#a56a3f",
	"#e9a23b",
	"#3f88c5",
	"#d0613f",
	"#8b6bb1",
];

const CROP_BAR_COLORS = [
	"#a56a3f",
	"#d18b32",
	"#e9a23b",
	"#d0613f",
	"#e0b64a",
];

const ACTIVE_ORDER_STATUSES: OrderStatus[] = ["confirmed", "dispatched"];
const NON_PURCHASED_STATUSES: OrderStatus[] = ["cancelled", "failed"];

function toFiniteNumber(value: number) {
	return Number.isFinite(value) ? value : 0;
}

export function formatTaka(value: number) {
	return `৳${currencyFormatter.format(toFiniteNumber(value))}`;
}

export function formatKg(value: number) {
	return `${numberFormatter.format(toFiniteNumber(value))} kg`;
}

export function formatOverviewDate(value: string) {
	if (!value) return "—";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "—";
	return dateFormatter.format(date);
}

export function formatCompactTaka(value: number) {
	if (!Number.isFinite(value)) return "৳0";
	if (Math.abs(value) >= 1000) {
		const thousands = value / 1000;
		const formatted = Number.isInteger(thousands)
			? thousands.toFixed(0)
			: thousands.toFixed(1);
		return `৳${formatted}k`;
	}
	return `৳${Math.round(value)}`;
}

export function getFirstName(name?: string | null) {
	const trimmed = name?.trim();
	if (!trimmed) return "";
	return trimmed.split(/\s+/)[0] ?? "";
}

function buildNextHarvest(orders: Order[]): NextHarvest | null {
	const today = new Date();
	today.setHours(0, 0, 0, 0);

	const upcoming = orders
		.filter(
			(order) =>
				order.status !== "cancelled" &&
				order.status !== "failed" &&
				order.status !== "delivered",
		)
		.map((order) => {
			const harvestDate = new Date(order.harvestDate);
			const harvestDay = new Date(harvestDate);
			harvestDay.setHours(0, 0, 0, 0);

			return { order, harvestDay };
		})
		.filter(
			({ harvestDay }) =>
				Number.isFinite(harvestDay.getTime()) &&
				harvestDay.getTime() >= today.getTime(),
		)
		.sort(
			(first, second) =>
				first.harvestDay.getTime() - second.harvestDay.getTime(),
		);

	const next = upcoming[0];
	if (!next) return null;

	return {
		order: next.order,
		daysToHarvest: Math.round(
			(next.harvestDay.getTime() - today.getTime()) / 86_400_000,
		),
	};
}

function buildMonthlySpending(paidOrders: Order[]): MonthlySpendingPoint[] {
	const now = new Date();
	const buckets: MonthlySpendingPoint[] = [];
	const bucketIndex = new Map<string, number>();

	for (let offset = 7; offset >= 0; offset--) {
		const monthDate = new Date(now.getFullYear(), now.getMonth() - offset, 1);
		const key = `${monthDate.getFullYear()}-${monthDate.getMonth()}`;
		bucketIndex.set(key, buckets.length);
		buckets.push({
			month: monthFormatter.format(monthDate),
			amount: 0,
			isCurrentMonth: offset === 0,
		});
	}

	for (const order of paidOrders) {
		const createdAt = new Date(order.createdAt);
		if (Number.isNaN(createdAt.getTime())) continue;

		const key = `${createdAt.getFullYear()}-${createdAt.getMonth()}`;
		const index = bucketIndex.get(key);
		if (index === undefined) continue;

		buckets[index].amount += toFiniteNumber(order.totalAmount);
	}

	return buckets;
}

function buildSpendingByCategory(
	paidOrders: Order[],
	categoryByBatchId: Record<string, string>,
): CategorySpendSlice[] {
	const categoryAmounts = new Map<string, number>();

	for (const order of paidOrders) {
		const category =
			(categoryByBatchId[order.batchId] || "Other").trim() || "Other";
		categoryAmounts.set(
			category,
			(categoryAmounts.get(category) ?? 0) +
				toFiniteNumber(order.totalAmount),
		);
	}

	const sorted = Array.from(categoryAmounts, ([name, amount]) => ({
		name,
		amount,
	})).sort((first, second) => second.amount - first.amount);

	const maxSlices = 5;
	let items = sorted;

	if (sorted.length > maxSlices) {
		const topItems = sorted.slice(0, maxSlices - 1);
		const restAmount = sorted
			.slice(maxSlices - 1)
			.reduce((sum, item) => sum + item.amount, 0);
		const otherIndex = topItems.findIndex((item) => item.name === "Other");

		if (otherIndex >= 0) {
			topItems[otherIndex] = {
				...topItems[otherIndex],
				amount: topItems[otherIndex].amount + restAmount,
			};
		} else {
			topItems.push({ name: "Other", amount: restAmount });
		}

		items = topItems;
	}

	const total = items.reduce((sum, item) => sum + item.amount, 0);

	return items.map((item, index) => ({
		name: item.name,
		amount: item.amount,
		percentage: total > 0 ? Math.round((item.amount / total) * 100) : 0,
		color:
			CATEGORY_COLORS[item.name] ??
			FALLBACK_CATEGORY_COLORS[index % FALLBACK_CATEGORY_COLORS.length],
	}));
}

function buildOrdersByStatus(orders: Order[]): StatusBreakdownItem[] {
	return STATUS_DISPLAY_ORDER.map((status) => ({
		status,
		label: STATUS_LABELS[status],
		count: orders.filter((order) => order.status === status).length,
		color: STATUS_COLORS[status],
	})).filter((item) => item.count > 0);
}

function buildMostBoughtCrops(paidOrders: Order[]): MostBoughtCrop[] {
	const kgByCrop = new Map<string, number>();

	for (const order of paidOrders) {
		const name = (order.cropName || order.batchTitle || "Other").trim() || "Other";
		const kg = toFiniteNumber(order.quantityKg);
		kgByCrop.set(name, (kgByCrop.get(name) ?? 0) + kg);
	}

	return Array.from(kgByCrop, ([name, kg]) => ({ name, kg }))
		.sort((first, second) => second.kg - first.kg)
		.slice(0, 5)
		.map((item, index) => ({
			...item,
			color: CROP_BAR_COLORS[index % CROP_BAR_COLORS.length],
		}));
}

export function buildUserOverview(
	orders: Order[],
	categoryByBatchId: Record<string, string>,
): UserOverviewData {
	const paidOrders = orders.filter(
		(order) => order.paymentStatus === "paid",
	);
	const purchasedOrders = orders.filter(
		(order) => !NON_PURCHASED_STATUSES.includes(order.status),
	);

	const totalOrders = orders.length;
	const activeOrders = orders.filter((order) =>
		ACTIVE_ORDER_STATUSES.includes(order.status),
	).length;
	const totalKg = purchasedOrders.reduce(
		(sum, order) => sum + toFiniteNumber(order.quantityKg),
		0,
	);
	const totalSpent = paidOrders.reduce(
		(sum, order) => sum + toFiniteNumber(order.totalAmount),
		0,
	);

	const activeOrdersList = orders
		.filter((order) => ACTIVE_ORDER_STATUSES.includes(order.status))
		.sort(
			(first, second) =>
				new Date(first.harvestDate).getTime() -
				new Date(second.harvestDate).getTime(),
		)
		.slice(0, 4);

	return {
		stats: {
			totalOrders,
			activeOrders,
			totalKg,
			totalSpent,
		},
		nextHarvest: buildNextHarvest(orders),
		monthlySpending: buildMonthlySpending(paidOrders),
		spendingByCategory: buildSpendingByCategory(
			paidOrders,
			categoryByBatchId,
		),
		ordersByStatus: buildOrdersByStatus(orders),
		activeOrders: activeOrdersList,
		mostBoughtCrops: buildMostBoughtCrops(paidOrders),
	};
}
