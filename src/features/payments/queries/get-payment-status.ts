import { getMyOrderById } from "../../orders/queries/get-my-order-by-id";
import type { ApiResponse, PaymentStatus } from "../types/payment.types";

export async function getPaymentStatus(
	orderId: string,
	token: string,
): Promise<ApiResponse<PaymentStatus>> {
	const orderResponse = await getMyOrderById(orderId, token);

	return {
		...orderResponse,
		data: {
			paymentStatus: orderResponse.data.paymentStatus,
			tranId: orderResponse.data.tranId,
		},
	};
}
