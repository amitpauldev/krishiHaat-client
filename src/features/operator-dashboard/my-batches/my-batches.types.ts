import type { Batch } from "@/features/batches";

export type BatchConfirmation = {
	type: "delete" | "cancel";
	batch: Batch;
	deleteBlocked: boolean | null;
};
