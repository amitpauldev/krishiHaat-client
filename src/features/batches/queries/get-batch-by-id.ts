import { BATCHES_API_URL } from "../batches-api";
import type { ApiResponse, Batch } from "../types/batch.types";

export async function getBatchById(id: string): Promise<ApiResponse<Batch>> {
	const response = await fetch(`${BATCHES_API_URL}/${id}`, {
		method: "GET",
		cache: "no-store",
	});

	let result: ApiResponse<Batch> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to retrieve batch");
	}

	if (!result) {
		throw new Error("The server returned an invalid batch response.");
	}

	return result;
}
