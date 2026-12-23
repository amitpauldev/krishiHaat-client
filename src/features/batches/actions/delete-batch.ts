import { BATCHES_API_URL } from "../batches-api";
import type { ApiMessageResponse } from "../types/batch.types";

export async function deleteBatch(
	id: string,
	token: string,
): Promise<ApiMessageResponse> {
	const response = await fetch(`${BATCHES_API_URL}/${id}`, {
		method: "DELETE",
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});

	let result: ApiMessageResponse | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to delete batch");
	}

	if (!result) {
		throw new Error("The server returned an invalid batch response.");
	}

	return result;
}
