export interface Crop {
	_id: string;
	name: string;
	category: string;
	season: string;
	image: string;
	description: string;
	isActive: boolean;
	createdAt: string;
	updatedAt: string;
}

export type CreateCropInput = Pick<
	Crop,
	"name" | "category" | "season" | "image" | "description"
>;

export type UpdateCropInput = Partial<CreateCropInput> &
	Partial<Pick<Crop, "isActive">>;

export interface CropQueryParams {
	isActive?: boolean;
	category?: string;
}

export interface ApiResponse<T> {
	success: boolean;
	message: string;
	data: T;
	error?: string;
}
