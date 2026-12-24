"use client";

import { useEffect, useMemo, useState } from "react";
import { authClient } from "@/lib/authentication/auth-client";
import { getMyOrders, type Order } from "@/features/orders";
import type { OrderFilter } from "./my-orders.types";
import {
	countOrdersByFilter,
	filterOrders,
} from "./order-utils";

export function useMyOrders() {
	const { data: session, isPending: isSessionPending } = authClient.useSession();
	const userId = session?.user?.id;

	const [orders, setOrders] = useState<Order[]>([]);
	const [filter, setFilter] = useState<OrderFilter>("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState<string | null>(null);
	const [reloadIndex, setReloadIndex] = useState(0);
	const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

	useEffect(() => {
		if (isSessionPending) return;

		if (!userId) return;

		let isCurrent = true;

		async function loadOrders() {
			setIsLoading(true);
			setLoadError(null);

			try {
				const { data: tokenData, error: tokenError } =
					await authClient.token();

				if (tokenError || !tokenData?.token) {
					throw new Error(
						tokenError?.message ||
							"Your session has expired. Please sign in again.",
					);
				}

				const result = await getMyOrders(tokenData.token);
				if (!isCurrent) return;

				setOrders(result.data);
			} catch (error) {
				if (!isCurrent) return;

				setLoadError(
					error instanceof Error
						? error.message
						: "Unable to load your orders.",
				);
			} finally {
				if (isCurrent) setIsLoading(false);
			}
		}

		void loadOrders();

		return () => {
			isCurrent = false;
		};
	}, [isSessionPending, userId, reloadIndex]);

	const counts = useMemo(() => countOrdersByFilter(orders), [orders]);

	const visibleOrders = useMemo(
		() => filterOrders(orders, filter, searchQuery),
		[orders, filter, searchQuery],
	);

	const selectedOrder = useMemo(
		() => orders.find((order) => order._id === selectedOrderId) ?? null,
		[orders, selectedOrderId],
	);

	return {
		orders: visibleOrders,
		totalCount: orders.length,
		hasSession: Boolean(userId),
		filter,
		counts,
		searchQuery,
		isLoading: isSessionPending || (Boolean(userId) && isLoading),
		loadError,
		selectedOrder,
		onFilterChange: setFilter,
		onSearchChange: setSearchQuery,
		onSelectOrder: (order: Order) => setSelectedOrderId(order._id),
		onSelectedOrderOpenChange: (open: boolean) => {
			if (!open) setSelectedOrderId(null);
		},
		onRetry: () => setReloadIndex((current) => current + 1),
		onClearFilters: () => {
			setFilter("all");
			setSearchQuery("");
		},
	};
}
