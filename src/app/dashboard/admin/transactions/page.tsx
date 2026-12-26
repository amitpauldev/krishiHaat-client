import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/authentication/auth";
import { TransactionsManager } from "@/features/admin-dashboard/manage-transactions";

export default async function AdminTransactions() {
	const session = await auth.api.getSession({ headers: await headers() });
	if (!session)
		redirect("/login?callbackURL=%2Fdashboard%2Fadmin%2Ftransactions");
	if (session.user.role !== "admin") redirect("/dashboard");
	return <TransactionsManager key={session.user.id} />;
}
