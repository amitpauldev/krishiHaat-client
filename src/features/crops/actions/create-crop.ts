import type { Crop, CreateCropInput, ApiResponse } from "../types/crop.types";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export async function createCrop(
	data: CreateCropInput,
	token: string,
): Promise<ApiResponse<Crop>> {
	const response = await fetch(`${API_URL}/crops`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`, // const { data, error } = await authClient.token() => data.token
		},
		body: JSON.stringify(data),
	});

	const result: ApiResponse<Crop> = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to create crop");
	}

	return result;
}
