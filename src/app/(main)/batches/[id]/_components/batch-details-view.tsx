import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Batch } from "@/features/batches";
import { BatchFacts } from "./batch-facts";
import { BatchPhoto } from "./batch-photo";
import { BatchPriceCard } from "./batch-price-card";
import { OperatorCard } from "./operator-card";

export function BatchDetailsView({ batch }: { batch: Batch }) {
	return (
		<main className="min-h-full bg-[#f4f6ed]">
			<div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
				<nav
					aria-label="Breadcrumb"
					className="mb-5 flex items-center gap-1.5 text-xs text-muted-foreground"
				>
					<Link
						href="/batches"
						className="font-medium transition-colors hover:text-brand"
					>
						Harvest batches
					</Link>
					<ChevronRight className="size-3.5" aria-hidden="true" />
					<span className="max-w-[65vw] truncate text-foreground">
						{batch.title}
					</span>
				</nav>

				<div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.9fr)] lg:gap-8">
					<div className="space-y-6">
						<BatchPhoto
							image={batch.image}
							title={batch.title}
							status={batch.status}
							availableKg={batch.availableKg}
						/>

						<section>
							<p className="text-xs font-semibold text-brand">
								{batch.cropName}
								{batch.category ? ` · ${batch.category}` : ""}
							</p>
							<h1 className="mt-2 font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">
								{batch.title}
							</h1>
							<p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
								{batch.description}
							</p>
						</section>

						<BatchFacts batch={batch} />
					</div>

					<aside className="space-y-4 lg:sticky lg:top-15">
						<BatchPriceCard batch={batch} />
						<OperatorCard batch={batch} />
					</aside>
				</div>
			</div>
		</main>
	);
}
