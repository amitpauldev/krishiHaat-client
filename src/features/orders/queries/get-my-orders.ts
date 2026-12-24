import { ORDERS_API_URL } from "../orders-api";
import type {
	ApiResponse,
	Order,
	OrderQueryParams,
} from "../types/order.types";

export async function getMyOrders(
	token: string,
	params?: OrderQueryParams,
): Promise<ApiResponse<Order[]>> {
	const searchParams = new URLSearchParams();

	if (params?.status) {
		searchParams.set("status", params.status);
	}

	const query = searchParams.toString();
	const response = await fetch(
		`${ORDERS_API_URL}/my-orders${query ? `?${query}` : ""}`,
		{
			method: "GET",
			cache: "no-store",
			headers: {
				Authorization: `Bearer ${token}`,
			},
		},
	);

	let result: ApiResponse<Order[]> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to retrieve orders");
	}

	if (!result) {
		throw new Error("The server returned an invalid orders response.");
	}

	return result;
}
