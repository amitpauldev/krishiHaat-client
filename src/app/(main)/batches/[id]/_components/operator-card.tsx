import { BadgeCheck, Sprout } from "lucide-react";
import type { Batch } from "@/features/batches";

export function OperatorCard({ batch }: { batch: Batch }) {
	return (
		<section className="rounded-3xl border border-[#dce8d1] bg-[#edf3e6] p-5 sm:p-6">
			<div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
				<Sprout className="size-4 text-brand" aria-hidden="true" />
				Grown by
			</div>
			<h2 className="mt-2 font-heading text-xl leading-snug font-semibold text-brand">
				{batch.farmName || batch.operatorName}
			</h2>
			<p className="mt-1 text-sm text-muted-foreground">
				{batch.operatorName}
				{batch.district ? ` · ${batch.district}` : ""}
			</p>
			<div className="mt-4 flex items-center gap-2 text-xs font-semibold text-brand">
				<BadgeCheck className="size-4" aria-hidden="true" />
				Verified by KrishiHaat
			</div>
		</section>
	);
}
