import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/authentication/auth";
import { AdminOverview } from "@/features/admin-dashboard/overview/admin-overview";

export default async function AdminDashboard() {
	const session = await auth.api.getSession({ headers: await headers() });
	if (!session) redirect("/login?callbackURL=%2Fdashboard%2Fadmin");
	if (session.user.role !== "admin") redirect("/dashboard");
	return <AdminOverview />;
}
