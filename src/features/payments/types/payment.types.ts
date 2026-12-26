import type { OrderPaymentStatus } from "../../orders/types/order.types";

export interface InitiatePaymentResult {
	gatewayUrl: string;
	tranId: string;
}

export interface PaymentRecord {
	_id: string;
	tranId: string;
	buyerEmail: string;
	operatorEmail: string;
	cropName: string;
	amount: number;
	currency: string;
	cardType: string | null;
	status: "VALID" | "FAILED" | "CANCELLED";
	createdAt: string;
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
