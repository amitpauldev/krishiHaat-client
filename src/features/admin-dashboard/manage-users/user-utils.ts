import { normalizeRole } from "@/lib/authentication/roles";
import type { ManagedUser, UserFilter } from "./user-types";

export const USER_FILTER_TABS: readonly {
	id: UserFilter;
	label: string;
}[] = [
	{ id: "all", label: "All" },
	{ id: "user", label: "Users" },
	{ id: "operator", label: "Operators" },
	{ id: "pending", label: "Waiting verification" },
	{ id: "admin", label: "Admins" },
];

export type UserFilterCounts = Record<UserFilter, number>;

export function getFilterCounts(users: ManagedUser[]): UserFilterCounts {
	const counts: UserFilterCounts = {
		all: users.length,
		user: 0,
		operator: 0,
		pending: 0,
		admin: 0,
	};

	for (const user of users) {
		const role = normalizeRole(user.role);

		if (role === "operator") {
			counts.operator += 1;
			if (!user.isVerified) counts.pending += 1;
		} else if (role === "admin") {
			counts.admin += 1;
		} else {
			counts.user += 1;
		}
	}

	return counts;
}

export function filterUsers(
	users: ManagedUser[],
	filter: UserFilter,
	searchQuery: string,
): ManagedUser[] {
	const query = searchQuery.trim().toLowerCase();

	return users.filter((user) => {
		const role = normalizeRole(user.role);
		const matchesFilter =
			filter === "all"
				? true
				: filter === "pending"
					? role === "operator" && !user.isVerified
					: role === filter;

		if (!matchesFilter) return false;
		if (!query) return true;

		return [user.name, user.email, user.farmName, user.district].some((value) =>
			value?.toLowerCase().includes(query),
		);
	});
}

export function getUserDisplayName(user: ManagedUser): string {
	return user.name.trim() || "Unnamed user";
}

export function getUserInitials(name: string): string {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "?";
	const first = parts[0][0];
	const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
	return `${first}${last}`.toUpperCase();
}
