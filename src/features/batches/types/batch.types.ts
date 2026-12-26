export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";

export interface BatchCropSummary {
	_id: string;
	name: string;
	category: string;
	image: string;
	season: string;
}

export interface Batch {
	_id: string;
	cropId: string | BatchCropSummary;
	cropName: string;
	category: string;
	title: string;
	description: string;
	image: string;
	district: string;
	harvestDate: string;
	totalKg: number;
	availableKg: number;
	pricePerKg: number;
	minOrderKg: number;
	deliveryCharge: number;
	status: BatchStatus;
	operatorName: string;
	operatorEmail: string;
	farmName: string;
	createdAt: string;
	updatedAt: string;
}

export type CreateBatchInput = Omit<
	Pick<
		Batch,
		| "cropId"
		| "title"
		| "description"
		| "image"
		| "district"
		| "harvestDate"
		| "totalKg"
		| "pricePerKg"
		| "minOrderKg"
		| "deliveryCharge"
	>,
	"cropId"
> & { cropId: string };

export type UpdateBatchInput = Partial<
	Pick<
		Batch,
		| "title"
		| "description"
		| "image"
		| "district"
		| "harvestDate"
		| "totalKg"
		| "pricePerKg"
		| "minOrderKg"
		| "deliveryCharge"
	>
>;

export interface BatchQueryParams {
	status?: BatchStatus;
	cropId?: string;
	district?: string;
}

export interface BatchOrder {
	_id: string;
	[key: string]: unknown;
}

export interface OperatorStats {
	totalBatches: number;
	openBatches: number;
	totalKgSold: number;
	totalRevenue: number;
	monthlyRevenue: { month: string; amount: number }[];
	revenueByCrop: { crop: string; amount: number }[];
	kgSoldByBatch: { _id: string; title: string; kg: number }[];
	openBatchDetails: Pick<Batch, "_id" | "title" | "totalKg" | "availableKg" | "harvestDate">[];
}

export interface ApiResponse<T> {
	success: boolean;
	message: string;
	data: T;
	error?: string;
}

export interface ApiMessageResponse {
	success: boolean;
	message: string;
}
