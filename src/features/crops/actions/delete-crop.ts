import { CROPS_API_URL } from "../crops-api";
import type { Crop, ApiResponse } from "../types/crop.types";

export async function deleteCrop(
	id: string,
	token: string,
): Promise<ApiResponse<Crop>> {
	const response = await fetch(`${CROPS_API_URL}/${id}`, {
		method: "DELETE",
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});

	let result: ApiResponse<Crop> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to delete crop");
	}

	if (!result) {
		throw new Error("The server returned an invalid crop response.");
	}

	return result;
}
