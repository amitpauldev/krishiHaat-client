export type OrderStatus =
	| "pending"
	| "confirmed"
	| "dispatched"
	| "delivered"
	| "failed"
	| "cancelled";

export type OrderPaymentStatus = "unpaid" | "paid" | "refund_pending";

export interface Order {
	_id: string;
	batchId: string;
	batchTitle: string;
	cropName: string;
	image: string;
	harvestDate: string;
	operatorEmail: string;
	farmName: string;
	buyerName: string;
	buyerEmail: string;
	buyerPhone: string;
	deliveryAddress: string;
	deliveryDistrict: string;
	quantityKg: number;
	pricePerKg: number;
	deliveryCharge: number;
	totalAmount: number;
	status: OrderStatus;
	paymentStatus: OrderPaymentStatus;
	tranId: string;
	createdAt: string;
	updatedAt: string;
}

export type CreateOrderInput = Pick<
	Order,
	| "batchId"
	| "buyerPhone"
	| "deliveryAddress"
	| "deliveryDistrict"
	| "quantityKg"
>;

export interface OrderQueryParams {
	status?: OrderStatus;
}

export interface ApiResponse<T> {
	success: boolean;
	message: string;
	data: T;
	error?: string;
}
