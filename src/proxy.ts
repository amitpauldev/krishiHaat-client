import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/authentication/auth";
import {
	dashboardPathForRole,
	roleForDashboardNamespace,
} from "@/lib/authentication/roles";

export async function proxy(request: NextRequest) {
	const { pathname, search } = request.nextUrl;
	const session = await auth.api.getSession({ headers: request.headers });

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
