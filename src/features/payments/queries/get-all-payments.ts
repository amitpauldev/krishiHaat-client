import { PAYMENTS_API_URL } from "../payments-api";
import type { ApiResponse, PaymentRecord } from "../types/payment.types";

export async function getAllPayments(
	token: string,
): Promise<ApiResponse<PaymentRecord[]>> {
	const response = await fetch(PAYMENTS_API_URL, {
		headers: { Authorization: `Bearer ${token}` },
		cache: "no-store",
	});
	const result = await response.json().catch(() => null);
	if (!response.ok || !result?.success || !Array.isArray(result.data)) {
		throw new Error(result?.message || "Unable to load transactions.");
	}
	return result;
}
