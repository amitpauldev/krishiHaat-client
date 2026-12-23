import type { Crop, UpdateCropInput, ApiResponse } from "../types/crop.types";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export async function updateCrop(
	id: string,
	data: UpdateCropInput,
	token: string,
): Promise<ApiResponse<Crop>> {
	const response = await fetch(`${API_URL}/crops/${id}`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify(data),
	});

	const result: ApiResponse<Crop> = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to update crop");
	}

	return result;
}
