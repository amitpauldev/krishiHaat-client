import type { Crop, CropQueryParams, ApiResponse } from "../types/crop.types";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export async function getAllCrops(
	params?: CropQueryParams,
): Promise<ApiResponse<Crop[]>> {
	const searchParams = new URLSearchParams();

	if (params?.isActive !== undefined) {
		searchParams.set("isActive", params.isActive.toString());
	}

	if (params?.category) {
		searchParams.set("category", params.category);
	}

	const query = searchParams.toString(); // example: "isActive=true&category=vegetable"

	const response = await fetch(`${API_URL}/crops${query ? `?${query}` : ""}`, {
		method: "GET",
		next: {
			revalidate: 60 * 60 * 24 * 7, // Cache for 7 days > must revalidate after mutation (create, update, delete) to ensure fresh data, using revalidatePath() from next/cache
		},
	});

	const result: ApiResponse<Crop[]> = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to retrieve crops");
	}

	return result;
}
