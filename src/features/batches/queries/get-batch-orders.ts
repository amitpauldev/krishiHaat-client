import { BATCHES_API_URL } from "../batches-api";
import type { ApiResponse, BatchOrder } from "../types/batch.types";

export async function getBatchOrders(
	id: string,
	token: string,
): Promise<ApiResponse<BatchOrder[]>> {
	const response = await fetch(`${BATCHES_API_URL}/${id}/orders`, {
		method: "GET",
		cache: "no-store",
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});

	let result: ApiResponse<BatchOrder[]> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to retrieve batch orders");
	}

	if (!result) {
		throw new Error("The server returned an invalid batch orders response.");
	}

	return result;
}
