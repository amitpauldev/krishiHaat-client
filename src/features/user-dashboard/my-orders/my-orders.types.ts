import type { OrderStatus } from "@/features/orders";

export type OrderFilter = "all" | OrderStatus;

export type OrderFilterCounts = Record<OrderFilter, number>;
