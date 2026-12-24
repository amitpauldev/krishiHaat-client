import { PAYMENTS_API_URL } from "../payments-api";
import type {
	ApiResponse,
	InitiatePaymentResult,
} from "../types/payment.types";

export async function initiatePayment(
	orderId: string,
	token: string,
): Promise<ApiResponse<InitiatePaymentResult>> {
	const response = await fetch(`${PAYMENTS_API_URL}/initiate`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify({ orderId }),
	});

	let result: ApiResponse<InitiatePaymentResult> | null = null;
	try {
		result = await response.json();
	} catch {
		result = null;
	}

	if (!response.ok) {
		throw new Error(result?.message || "Failed to initiate payment");
	}

	if (!result) {
		throw new Error("The server returned an invalid payment response.");
	}

	return result;
}
