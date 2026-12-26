import type { Order, OrderStatus } from "@/features/orders";

export interface OverviewStats {
	totalOrders: number;
	activeOrders: number;
	totalKg: number;
	totalSpent: number;
}

export interface NextHarvest {
	order: Order;
	daysToHarvest: number;
}

export interface MonthlySpendingPoint {
	month: string;
	amount: number;
	isCurrentMonth: boolean;
}

export interface CategorySpendSlice {
	name: string;
	amount: number;
	percentage: number;
	color: string;
}

export interface StatusBreakdownItem {
	status: OrderStatus;
	label: string;
	count: number;
	color: string;
}

export interface MostBoughtCrop {
	name: string;
	kg: number;
	color: string;
}

export interface UserOverviewData {
	stats: OverviewStats;
	nextHarvest: NextHarvest | null;
	monthlySpending: MonthlySpendingPoint[];
	spendingByCategory: CategorySpendSlice[];
	ordersByStatus: StatusBreakdownItem[];
	activeOrders: Order[];
	mostBoughtCrops: MostBoughtCrop[];
}
