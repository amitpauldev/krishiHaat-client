import { ORDERS_API_URL } from "../orders-api";
import type { ApiResponse, Order } from "../types/order.types";

export async function getMyOrderById(
	id: string,
	token: string,
): Promise<ApiResponse<Order>> {
	const response = await fetch(`${ORDERS_API_URL}/${encodeURIComponent(id)}`, {
		method: "GET",
		cache: "no-store",
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});

	let result: ApiResponse<Order> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to retrieve order");
	}

	if (!result) {
		throw new Error("The server returned an invalid order response.");
	}

	return result;
}
