import { notFound } from "next/navigation";
import { getBatchById, type Batch } from "@/features/batches";
import { BatchDetailsView } from "./_components/batch-details-view";

export default async function BatchDetailsPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	let batch: Batch;

	try {
		const result = await getBatchById(id);
		batch = result.data;
	} catch (error) {
		if (
			error instanceof Error &&
			(error.message === "Batch not found" || error.message === "Invalid batch ID")
		) {
			notFound();
		}
		throw error;
	}

	return <BatchDetailsView batch={batch} />;
}
