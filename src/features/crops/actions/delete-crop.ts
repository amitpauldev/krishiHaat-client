import type { Crop, ApiResponse } from "../types/crop.types";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export async function deleteCrop(
	id: string,
	token: string,
): Promise<ApiResponse<Crop>> {
	const response = await fetch(`${API_URL}/crops/${id}`, {
		method: "DELETE",
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});

	const result: ApiResponse<Crop> = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to delete crop");
	}

	return result;
}
