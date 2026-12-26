import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/authentication/auth";
import { getAllBatches } from "@/features/batches/queries/get-all-batches";
import { AdminBatches } from "@/features/admin-dashboard/manage-batches/admin-batches";

const statuses = ["open", "dispatched", "delivered", "cancelled"] as const;

export default async function AdminBatchesPage() {
	const session = await auth.api.getSession({ headers: await headers() });
	if (!session) redirect("/login?callbackURL=%2Fdashboard%2Fadmin%2Fbatches");
	if (session.user.role !== "admin") redirect("/dashboard");

	// The API defaults to open batches when no status is supplied.
	const results = await Promise.all(
		statuses.map((status) => getAllBatches({ status })),
	);
	const batches = results
		.flatMap(({ data }) => data)
		.sort(
			(a, b) =>
				b.createdAt.localeCompare(a.createdAt) || b._id.localeCompare(a._id),
		);

	return <AdminBatches batches={batches} />;
}
