const HEADER_PLACEHOLDERS = 7;

export function MyOrdersLoading() {
	return (
		<div className="space-y-5" aria-busy="true" aria-label="Loading orders">
			<div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
				<div className="h-12 w-full max-w-md animate-pulse rounded-full bg-muted" />
				<div className="h-11 w-full animate-pulse rounded-full bg-muted lg:w-72" />
			</div>

			<div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-brand/5">
				<div className="hidden items-center gap-6 bg-secondary/60 px-5 py-4 xl:flex">
					{Array.from({ length: HEADER_PLACEHOLDERS }).map((_, index) => (
						<div
							key={index}
							className="h-3.5 w-14 animate-pulse rounded bg-muted-foreground/15"
						/>
					))}
				</div>

				{Array.from({ length: 4 }).map((_, index) => (
					<div
						key={index}
						className="flex items-center gap-4 border-t border-border/80 px-4 py-4 first:border-t-0 sm:px-5"
					>
						<div className="size-14 shrink-0 animate-pulse rounded-xl bg-muted" />
						<div className="min-w-0 flex-1 space-y-2">
							<div className="h-4 w-44 max-w-full animate-pulse rounded bg-muted" />
							<div className="h-3 w-28 animate-pulse rounded bg-muted/80" />
						</div>
						<div className="hidden h-4 w-24 animate-pulse rounded bg-muted md:block" />
						<div className="hidden h-7 w-28 animate-pulse rounded-full bg-muted lg:block" />
					</div>
				))}
			</div>
		</div>
	);
}
