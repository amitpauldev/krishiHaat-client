import { authClient } from "@/lib/authentication/auth-client";
import type { ManagedUser } from "./user-types";

const PAGE_SIZE = 100;

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown): string {
	return typeof value === "string" ? value.trim() : "";
}

function readRole(value: unknown): string {
	if (Array.isArray(value)) {
		const roles = value.filter(
			(item): item is string => typeof item === "string",
		);
		if (roles.includes("admin")) return "admin";
		if (roles.includes("operator")) return "operator";
		return "user";
	}

	return readText(value) || "user";
}

function toManagedUser(value: unknown): ManagedUser | null {
	if (!isRecord(value) || typeof value.id !== "string") return null;

	const createdAt = value.createdAt;

	return {
		id: value.id,
		name: readText(value.name),
		email: readText(value.email),
		role: readRole(value.role),
		district: readText(value.district) || null,
		farmName: readText(value.farmName) || null,
		image: readText(value.image) || null,
		isVerified: value.isVerified === true,
		createdAt:
			createdAt instanceof Date || typeof createdAt === "string"
				? createdAt
				: null,
	};
}

export async function fetchAdminUsers(): Promise<ManagedUser[]> {
	const users: ManagedUser[] = [];
	let offset = 0;

	for (;;) {
		const { data, error } = await authClient.admin.listUsers({
			query: {
				limit: PAGE_SIZE,
				offset,
				sortBy: "createdAt",
				sortDirection: "desc",
			},
		});

		if (error) {
			throw new Error(error.message || "Unable to load users.");
		}

		const rawUsers: unknown = data?.users;
		const page = Array.isArray(rawUsers) ? rawUsers : [];

		for (const rawUser of page) {
			const user = toManagedUser(rawUser);
			if (user) users.push(user);
		}

		offset += page.length;

		const total = typeof data?.total === "number" ? data.total : null;
		if (page.length < PAGE_SIZE || (total !== null && offset >= total)) {
			break;
		}
	}

	return users;
}

export async function updateUserVerification(
	user: ManagedUser,
	isVerified: boolean,
): Promise<ManagedUser> {
	const { data, error } = await authClient.admin.updateUser({
		userId: user.id,
		data: { isVerified },
	});

	if (error) {
		throw new Error(error.message || "Unable to update verification.");
	}

	const response = isRecord(data) && "user" in data ? data.user : data;
	const updated = toManagedUser(response);

	if (!updated) {
		return { ...user, isVerified };
	}

	return {
		...user,
		...updated,
		name: updated.name || user.name,
		email: updated.email || user.email,
		district: updated.district ?? user.district,
		farmName: updated.farmName ?? user.farmName,
		image: updated.image ?? user.image,
		createdAt: updated.createdAt ?? user.createdAt,
		isVerified,
	};
}
