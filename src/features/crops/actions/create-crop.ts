import { CROPS_API_URL } from "../crops-api";
import type { Crop, CreateCropInput, ApiResponse } from "../types/crop.types";

export async function createCrop(
	data: CreateCropInput,
	token: string,
): Promise<ApiResponse<Crop>> {
	const response = await fetch(CROPS_API_URL, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`, // const { data, error } = await authClient.token() => data.token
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
		throw new Error(result?.message || "Failed to create crop");
	}

	if (!result) {
		throw new Error("The server returned an invalid crop response.");
	}

	return result;
}
