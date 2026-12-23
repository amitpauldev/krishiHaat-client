import { CROPS_API_URL } from "../crops-api";
import type { Crop, CropQueryParams, ApiResponse } from "../types/crop.types";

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

	const response = await fetch(`${CROPS_API_URL}${query ? `?${query}` : ""}`, {
		method: "GET",
		cache: "no-store",
	});

	let result: ApiResponse<Crop[]> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to retrieve crops");
	}

	if (!result) {
		throw new Error("The server returned an invalid crops response.");
	}

	return result;
}
