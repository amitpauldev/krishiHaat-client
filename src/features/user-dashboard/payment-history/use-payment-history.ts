"use client";

import { useEffect, useMemo, useState } from "react";
import { getMyOrders } from "@/features/orders";
import { getPaymentStatus } from "@/features/payments";
import { authClient } from "@/lib/authentication/auth-client";
import type { PaymentHistoryItem } from "./payment-history.types";
import {
	buildPaymentHistorySummary,
	toPaymentHistoryItem,
} from "./payment-history-utils";

export function usePaymentHistory() {
	const { data: session, isPending: isSessionPending } = authClient.useSession();
	const userId = session?.user?.id;

	const [payments, setPayments] = useState<PaymentHistoryItem[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState<string | null>(null);
	const [reloadIndex, setReloadIndex] = useState(0);

	useEffect(() => {
		if (isSessionPending) return;
		if (!userId) return;

		let isCurrent = true;

		async function loadPayments() {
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

				const token = tokenData.token;
				const ordersResponse = await getMyOrders(token);
				const orders = ordersResponse.data;

				const statusResults = await Promise.allSettled(
					orders.map((order) => getPaymentStatus(order._id, token)),
				);

				if (!isCurrent) return;

				const items = orders.map((order, index) => {
					const statusResult = statusResults[index];
					const statusData =
						statusResult?.status === "fulfilled"
							? statusResult.value.data
							: null;

					return toPaymentHistoryItem(order, statusData);
				});

				setPayments(items);
			} catch (error) {
				if (!isCurrent) return;

				setLoadError(
					error instanceof Error
						? error.message
						: "Unable to load your payment history.",
				);
			} finally {
				if (isCurrent) setIsLoading(false);
			}
		}

		void loadPayments();

		return () => {
			isCurrent = false;
		};
	}, [isSessionPending, userId, reloadIndex]);

	const summary = useMemo(
		() => buildPaymentHistorySummary(payments),
		[payments],
	);

	return {
		payments,
		summary,
		hasSession: Boolean(userId),
		isLoading: isSessionPending || (Boolean(userId) && isLoading),
		loadError,
		onRetry: () => setReloadIndex((current) => current + 1),
	};
}
