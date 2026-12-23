import { CROPS_API_URL } from "../crops-api";
import type { Crop, UpdateCropInput, ApiResponse } from "../types/crop.types";

export async function updateCrop(
	id: string,
	data: UpdateCropInput,
	token: string,
): Promise<ApiResponse<Crop>> {
	const response = await fetch(`${CROPS_API_URL}/${id}`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify(data),
	});

	let result: ApiResponse<Crop> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to update crop");
	}

	if (!result) {
		throw new Error("The server returned an invalid crop response.");
	}

	return result;
}
