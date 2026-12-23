export function UsersLoading() {
	return (
		<section className="space-y-7" aria-busy="true" aria-label="Loading users">
			<div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
				<div>
					<div className="h-12 w-64 animate-pulse rounded-xl bg-muted sm:w-80" />
					<div className="mt-3 h-5 w-80 max-w-full animate-pulse rounded-lg bg-muted/80" />
				</div>
				<div className="h-13 w-full animate-pulse rounded-full bg-muted xl:w-[35rem]" />
			</div>

			<div className="space-y-4">
				<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div className="h-11 w-full animate-pulse rounded-full bg-muted sm:max-w-sm" />
					<div className="h-10 w-44 animate-pulse rounded-full bg-muted" />
				</div>

				<div className="hidden overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-brand/5 xl:block">
					<div className="flex items-center gap-6 bg-secondary/60 px-6 py-4">
						<div className="h-3.5 w-14 animate-pulse rounded bg-muted-foreground/15" />
						<div className="h-3.5 w-12 animate-pulse rounded bg-muted-foreground/15" />
						<div className="h-3.5 w-16 animate-pulse rounded bg-muted-foreground/15" />
						<div className="h-3.5 w-14 animate-pulse rounded bg-muted-foreground/15" />
						<div className="ml-auto h-3.5 w-20 animate-pulse rounded bg-muted-foreground/15" />
					</div>

					{Array.from({ length: 4 }).map((_, index) => (
						<div
							key={index}
							className="flex items-center gap-4 border-t border-border/80 px-6 py-5"
						>
							<div className="size-11 shrink-0 animate-pulse rounded-full bg-muted" />
							<div className="min-w-0 flex-1 space-y-2">
								<div className="h-4 w-36 max-w-full animate-pulse rounded bg-muted" />
								<div className="h-3.5 w-56 max-w-full animate-pulse rounded bg-muted/80" />
							</div>
							<div className="h-7 w-20 animate-pulse rounded-full bg-muted" />
							<div className="h-4 w-20 animate-pulse rounded bg-muted" />
							<div className="h-4 w-24 animate-pulse rounded bg-muted" />
							<div className="ml-auto h-9 w-28 animate-pulse rounded-full bg-muted" />
						</div>
					))}
				</div>

				<div className="space-y-4 xl:hidden">
					{Array.from({ length: 3 }).map((_, index) => (
						<div
							key={index}
							className="rounded-3xl border border-border bg-card p-4 shadow-sm shadow-brand/5 sm:p-5"
						>
							<div className="flex items-center gap-3.5">
								<div className="size-11 shrink-0 animate-pulse rounded-full bg-muted" />
								<div className="min-w-0 flex-1 space-y-2">
									<div className="h-4 w-36 max-w-full animate-pulse rounded bg-muted" />
									<div className="h-3.5 w-52 max-w-full animate-pulse rounded bg-muted/80" />
								</div>
							</div>
							<div className="mt-4 h-20 animate-pulse rounded-2xl bg-muted/70" />
							<div className="mt-4 h-9 w-36 animate-pulse rounded-full bg-muted" />
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
