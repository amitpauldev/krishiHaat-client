import { dashboardPathForRole } from "./roles";

/**
 * Returns a safe, internal path for post-authentication redirects.
 * Rejects external URLs, protocol-relative URLs and auth pages so the
 * user can't be bounced back into a login/register loop.
 */
export function sanitizeCallbackURL(
	value: string | null | undefined,
): string | null {
	if (!value) return null;

	let path = value.trim();
	if (!path) return null;

	try {
		path = decodeURIComponent(path);
	} catch {
		// Keep the raw value if it isn't valid percent-encoding.
	}

	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) {
		return null;
	}

	const pathname = path.split(/[?#]/)[0];
	if (pathname === "/login" || pathname === "/register") {
		return null;
	}

	return path;
}

export function resolvePostAuthPath(
	callbackURL: string | null | undefined,
	role: unknown,
): string {
	return sanitizeCallbackURL(callbackURL) ?? dashboardPathForRole(role);
}

export function resolveSocialCallbackURL(
	callbackURL: string | null | undefined,
	fallback = "/dashboard",
): string {
	return sanitizeCallbackURL(callbackURL) ?? fallback;
}
