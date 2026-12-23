import type { Crop, ApiResponse } from "../types/crop.types";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export async function getCropById(id: string): Promise<ApiResponse<Crop>> {
	const response = await fetch(`${API_URL}/crops/${id}`, {
		method: "GET",
		cache: "no-store",
	});

	const result: ApiResponse<Crop> = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to retrieve crop");
	}

	return result;
}
