export type UserFilter = "all" | "user" | "operator" | "pending" | "admin";

export type ManagedUser = {
	id: string;
	name: string;
	email: string;
	role: string;
	district: string | null;
	farmName: string | null;
	image: string | null;
	isVerified: boolean;
	createdAt: string | Date | null;
};
