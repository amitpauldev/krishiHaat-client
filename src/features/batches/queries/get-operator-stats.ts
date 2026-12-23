import { OPERATOR_STATS_API_URL } from "../batches-api";
import type { ApiResponse, OperatorStats } from "../types/batch.types";

export async function getOperatorStats(
	token: string,
): Promise<ApiResponse<OperatorStats>> {
	const response = await fetch(OPERATOR_STATS_API_URL, {
		method: "GET",
		cache: "no-store",
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});

	let result: ApiResponse<OperatorStats> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to retrieve operator statistics");
	}

	if (!result) {
		throw new Error("The server returned an invalid operator statistics response.");
	}

	return result;
}
