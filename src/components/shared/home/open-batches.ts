import { getAllBatches } from "@/features/batches/queries/get-all-batches";

let pending: ReturnType<typeof getAllBatches> | undefined;

export function getOpenBatches() {
	pending ??= getAllBatches({ status: "open" })
		.then((result) => {
			if (!result.success) throw new Error(result.message);
			return result;
		})
		.finally(() => {
			pending = undefined;
		});
	return pending;
}
