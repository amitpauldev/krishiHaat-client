import { ORDERS_API_URL } from "../orders-api";
import type {
	ApiResponse,
	CreateOrderInput,
	Order,
} from "../types/order.types";

export async function createOrder(
	data: CreateOrderInput,
	token: string,
): Promise<ApiResponse<Order>> {
	const response = await fetch(ORDERS_API_URL, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify(data),
	});

	let result: ApiResponse<Order> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to create order");
	}

	if (!result) {
		throw new Error("The server returned an invalid order response.");
	}

	return result;
}
