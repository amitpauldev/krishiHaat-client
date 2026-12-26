import "server-only";
import { db } from "@/lib/authentication/auth";

export type Amount = { label: string; amount: number };
export type Count = { _id: string; count: number };

function statusCounts(collection: string) {
	return db
		.collection(collection)
		.aggregate<Count>([
			{ $group: { _id: "$status", count: { $sum: 1 } } },
			{ $sort: { count: -1, _id: 1 } },
		])
		.toArray();
}

type Revenue = {
	total: { amount: number }[];
	categories: Amount[];
	months: Amount[];
	farms: Amount[];
};

export async function getOverview() {
	const users = db.collection("user");
	const [totalUsers, operators, waiting, batches, orders, [revenue]] =
		await Promise.all([
			users.countDocuments(),
			users.countDocuments({ role: "operator" }),
			users.countDocuments({ role: "operator", isVerified: { $ne: true } }),
			statusCounts("batches"),
			statusCounts("orders"),
			db
				.collection("payments")
				.aggregate<Revenue>([
					{ $match: { status: "VALID" } },
					{
						$lookup: {
							from: "batches",
							localField: "batchId",
							foreignField: "_id",
							pipeline: [{ $project: { category: 1, farmName: 1 } }],
							as: "batch",
						},
					},
					{ $unwind: { path: "$batch", preserveNullAndEmptyArrays: true } },
					{
						$facet: {
							total: [{ $group: { _id: null, amount: { $sum: "$amount" } } }],
							categories: [
								{
									$group: {
										_id: { $ifNull: ["$batch.category", "Other"] },
										amount: { $sum: "$amount" },
									},
								},
								{ $sort: { amount: -1, _id: 1 } },
								{ $project: { _id: 0, label: "$_id", amount: 1 } },
							],
							farms: [
								{
									$group: {
										_id: "$operatorEmail",
										label: { $max: "$batch.farmName" },
										amount: { $sum: "$amount" },
									},
								},
								{ $sort: { amount: -1, _id: 1 } },
								{ $limit: 5 },
								{
									$project: {
										_id: 0,
										label: { $ifNull: ["$label", "Unknown farm"] },
										amount: 1,
									},
								},
							],
							months: [
								{
									$group: {
										_id: {
											$dateToString: {
												date: "$createdAt",
												format: "%Y-%m",
												timezone: "Asia/Dhaka",
											},
										},
										amount: { $sum: "$amount" },
									},
								},
								{ $project: { _id: 0, label: "$_id", amount: 1 } },
							],
						},
					},
				])
				.toArray(),
		]);
	const now = new Date(Date.now() + 6 * 3600000); // Dhaka, UTC+6
	const months = Array.from({ length: 8 }, (_, index) => {
		const date = new Date(
			Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 7 + index),
		);
		const key = date.toISOString().slice(0, 7);
		return {
			label: date.toLocaleString("en", { month: "short", timeZone: "UTC" }),
			amount: revenue.months.find((row) => row.label === key)?.amount ?? 0,
		};
	});
	return {
		totalUsers,
		operators,
		waiting,
		batches,
		orders,
		months,
		totalBatches: batches.reduce((sum, row) => sum + row.count, 0),
		totalRevenue: revenue.total[0]?.amount ?? 0,
		categories: revenue.categories,
		farms: revenue.farms,
	};
}
