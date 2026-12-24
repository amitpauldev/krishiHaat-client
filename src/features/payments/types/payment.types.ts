import type { OrderPaymentStatus } from "../../orders/types/order.types";

export interface InitiatePaymentResult {
	gatewayUrl: string;
	tranId: string;
}

export interface PaymentStatus {
	paymentStatus: OrderPaymentStatus;
	tranId: string;
}

export interface ApiResponse<T> {
	success: boolean;
	message: string;
	data: T;
	error?: string;
}
