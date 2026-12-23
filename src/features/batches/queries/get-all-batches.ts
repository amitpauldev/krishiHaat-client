import { BATCHES_API_URL } from "../batches-api";
import type {
	ApiResponse,
	Batch,
	BatchQueryParams,
} from "../types/batch.types";

export async function getAllBatches(
	params?: BatchQueryParams,
): Promise<ApiResponse<Batch[]>> {
	const searchParams = new URLSearchParams();

	if (params?.status) {
		searchParams.set("status", params.status);
	}

	if (params?.cropId) {
		searchParams.set("cropId", params.cropId);
	}

	if (params?.district) {
		searchParams.set("district", params.district);
	}

	const query = searchParams.toString();
	const response = await fetch(`${BATCHES_API_URL}${query ? `?${query}` : ""}`, {
		method: "GET",
		cache: "no-store",
	});

	let result: ApiResponse<Batch[]> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to retrieve batches");
	}

	if (!result) {
		throw new Error("The server returned an invalid batches response.");
	}

	return result;
}
