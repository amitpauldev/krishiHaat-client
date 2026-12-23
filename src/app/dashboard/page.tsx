import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/authentication/auth";
import { dashboardPathForRole } from "@/lib/authentication/roles";

/**
 * Generic post-login landing point (e.g. for Google sign-in when no
 * callbackURL was supplied). Resolves the user's role to the right dashboard.
 */
export default async function DashboardRedirectPage() {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session?.user) {
		redirect("/login");
	}

	redirect(dashboardPathForRole(session.user.role));
}
