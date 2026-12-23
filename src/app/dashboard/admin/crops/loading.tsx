export default function AdminCropsLoading() {
	return (
		<section className="space-y-7" aria-busy="true" aria-label="Loading crops">
			<div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<div className="h-12 w-64 animate-pulse rounded-xl bg-muted sm:w-80" />
					<div className="mt-3 h-5 w-72 max-w-full animate-pulse rounded-lg bg-muted/80" />
				</div>
				<div className="h-12 w-full animate-pulse rounded-full bg-muted sm:w-36" />
			</div>

			<div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-brand/5">
				<div className="flex items-center gap-6 bg-secondary/60 px-6 py-4">
					<div className="h-3.5 w-14 animate-pulse rounded bg-muted-foreground/15" />
					<div className="h-3.5 w-16 animate-pulse rounded bg-muted-foreground/15" />
					<div className="h-3.5 w-14 animate-pulse rounded bg-muted-foreground/15" />
					<div className="ml-auto h-3.5 w-14 animate-pulse rounded bg-muted-foreground/15" />
				</div>

				{Array.from({ length: 4 }).map((_, index) => (
					<div
						key={index}
						className="flex items-center gap-4 border-t border-border/80 px-6 py-5 first:border-t-0"
					>
						<div className="size-16 shrink-0 animate-pulse rounded-2xl bg-muted" />
						<div className="min-w-0 flex-1 space-y-2">
							<div className="h-4 w-40 max-w-full animate-pulse rounded bg-muted" />
							<div className="h-3.5 w-64 max-w-full animate-pulse rounded bg-muted/80" />
						</div>
						<div className="hidden h-4 w-20 animate-pulse rounded bg-muted sm:block" />
						<div className="hidden h-4 w-24 animate-pulse rounded bg-muted md:block" />
						<div className="hidden h-7 w-20 animate-pulse rounded-full bg-muted sm:block" />
					</div>
				))}
			</div>
		</section>
	);
}
