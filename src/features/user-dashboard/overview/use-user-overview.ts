"use client";

import { useEffect, useMemo, useState } from "react";
import { getBatchById } from "@/features/batches";
import { getMyOrders, type Order } from "@/features/orders";
import { authClient } from "@/lib/authentication/auth-client";
import {
	buildUserOverview,
	getFirstName,
} from "./overview-utils";

export function useUserOverview() {
	const { data: session, isPending: isSessionPending } = authClient.useSession();
	const userId = session?.user?.id;
	const displayName = getFirstName(session?.user?.name);

	const [orders, setOrders] = useState<Order[]>([]);
	const [categoryByBatchId, setCategoryByBatchId] = useState<
		Record<string, string>
	>({});
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState<string | null>(null);
	const [reloadIndex, setReloadIndex] = useState(0);

	useEffect(() => {
		if (isSessionPending) return;
		if (!userId) return;

		let isCurrent = true;

		async function loadOverview() {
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

				const ordersResponse = await getMyOrders(tokenData.token);
				const nextOrders = ordersResponse.data;

				const batchIds = Array.from(
					new Set(
						nextOrders
							.map((order) => order.batchId)
							.filter((batchId): batchId is string => Boolean(batchId)),
					),
				);

				const batchResults = await Promise.allSettled(
					batchIds.map(async (batchId) => {
						const response = await getBatchById(batchId);
						return { batchId, category: response.data.category };
					}),
				);

				if (!isCurrent) return;

				const nextCategories: Record<string, string> = {};
				for (const result of batchResults) {
					if (result.status === "fulfilled" && result.value.category) {
						nextCategories[result.value.batchId] = result.value.category;
					}
				}

				setOrders(nextOrders);
				setCategoryByBatchId(nextCategories);
			} catch (error) {
				if (!isCurrent) return;

				setLoadError(
					error instanceof Error
						? error.message
						: "Unable to load your dashboard.",
				);
			} finally {
				if (isCurrent) setIsLoading(false);
			}
		}

		void loadOverview();

		return () => {
			isCurrent = false;
		};
	}, [isSessionPending, userId, reloadIndex]);

	const overview = useMemo(
		() => buildUserOverview(orders, categoryByBatchId),
		[orders, categoryByBatchId],
	);

	return {
		overview,
		displayName,
		hasSession: Boolean(userId),
		isLoading: isSessionPending || (Boolean(userId) && isLoading),
		loadError,
		onRetry: () => setReloadIndex((current) => current + 1),
	};
}
