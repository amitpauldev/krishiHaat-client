import { BATCHES_API_URL } from "../batches-api";
import type {
	ApiResponse,
	Batch,
	UpdateBatchInput,
} from "../types/batch.types";

export async function updateBatch(
	id: string,
	data: UpdateBatchInput,
	token: string,
): Promise<ApiResponse<Batch>> {
	const response = await fetch(`${BATCHES_API_URL}/${id}`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify(data),
	});

	let result: ApiResponse<Batch> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to update batch");
	}

	if (!result) {
		throw new Error("The server returned an invalid batch response.");
	}

	return result;
}
