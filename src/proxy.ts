import { NextResponse, type NextRequest } from "next/server";
import type { auth } from "@/lib/authentication/auth";
import {
	dashboardPathForRole,
	roleForDashboardNamespace,
} from "@/lib/authentication/roles";

type Session = typeof auth.$Infer.Session;

async function getProxySession(request: NextRequest): Promise<Session | null> {
	const cookie = request.headers.get("cookie");
	if (!cookie) return null;

	// Use the auth route's connection rather than initializing MongoDB in Proxy.
	// The configured URL is trusted; never forward cookies to a request-supplied host.
	const baseURL = process.env.BETTER_AUTH_URL;
	if (!baseURL) throw new Error("BETTER_AUTH_URL is not configured");
	const url = new URL("/api/auth/get-session", baseURL);
	const response = await fetch(url, {
		headers: { cookie, accept: "application/json" },
		cache: "no-store",
		redirect: "error",
		signal: AbortSignal.timeout(10000),
	});

	if (!response.ok) throw new Error("Session lookup failed");

	const data: Session | null = await response.json();
	if (data === null) return null;
	if (
		typeof data?.user?.id !== "string" ||
		!data.user.id ||
		typeof data?.session?.userId !== "string" ||
		data.session.userId !== data.user.id
	) {
		throw new Error("Invalid session response");
	}
	return data;
}

export async function proxy(request: NextRequest) {
	const { pathname, search } = request.nextUrl;
	let session: Session | null;
	try {
		session = await getProxySession(request);
	} catch {
		// Fail closed rather than treating an unavailable auth service as a login.
		return new NextResponse("Unable to verify session. Please try again.", {
			status: 503,
			headers: { "Cache-Control": "no-store" },
		});
	}

	if (pathname === "/login" || pathname === "/register") {
		if (!session) return NextResponse.next();
		const destination = dashboardPathForRole(session.user.role);
		return NextResponse.redirect(new URL(destination, request.url));
	}

	if (!session) {
		const login = new URL("/login", request.url);
		login.searchParams.set("callbackURL", pathname + search);
		return NextResponse.redirect(login);
	}

	const requiredRole = roleForDashboardNamespace(pathname);
	if (requiredRole && session.user.role !== requiredRole) {
		return NextResponse.redirect(new URL("/unauthorized", request.url));
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/dashboard/:path*", "/login", "/register"],
};
