export type UserRole = "user" | "operator" | "admin";

export const USER_ROLES: readonly UserRole[] = ["user", "operator", "admin"];

export const ROLE_LABELS: Record<UserRole, string> = {
	user: "User",
	operator: "Operator",
	admin: "Admin",
};

const DASHBOARD_PATHS: Record<UserRole, string> = {
	user: "/dashboard/user",
	operator: "/dashboard/operator",
	admin: "/dashboard/admin",
};

export const ROLE_BADGE_STYLES: Record<UserRole, string> = {
	user: "bg-secondary text-brand",
	operator: "bg-harvest/20 text-amber-700",
	admin: "bg-brand text-white",
};

export function normalizeRole(role: unknown): UserRole {
	return typeof role === "string" &&
		(USER_ROLES as readonly string[]).includes(role)
		? (role as UserRole)
		: "user";
}

export function roleLabel(role: unknown): string {
	return ROLE_LABELS[normalizeRole(role)];
}

export function roleForDashboardNamespace(pathname: string): UserRole | null {
	const segment = pathname.split("/")[2];
	return USER_ROLES.find((role) => role === segment) ?? null;
}

export function dashboardPathForRole(role: unknown): string {
	return DASHBOARD_PATHS[normalizeRole(role)];
}
