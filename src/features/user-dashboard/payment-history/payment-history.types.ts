import type {
	OrderPaymentStatus,
	OrderStatus,
} from "@/features/orders";

export interface PaymentHistoryItem {
	orderId: string;
	batchTitle: string;
	cropName: string;
	farmName: string;
	amount: number;
	tranId: string;
	paymentStatus: OrderPaymentStatus;
	orderStatus: OrderStatus;
	createdAt: string;
}

export type PaymentDisplayStatus =
	| "paid"
	| "unpaid"
	| "refund_pending"
	| "failed"
	| "cancelled";

export interface CropSpendDatum {
	name: string;
	amount: number;
}

export interface PaymentHistorySummary {
	successfulCount: number;
	totalPaid: number;
	failedOrCancelledCount: number;
	cropSpend: CropSpendDatum[];
}
