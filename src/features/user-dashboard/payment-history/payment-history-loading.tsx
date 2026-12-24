export function PaymentHistoryLoading() {
	return (
		<div
			className="space-y-5"
			aria-busy="true"
			aria-label="Loading payment history"
		>
			<div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-4">
				<div className="h-32 animate-pulse rounded-3xl bg-muted" />
				<div className="h-32 animate-pulse rounded-3xl bg-muted" />
				<div className="h-56 animate-pulse rounded-3xl bg-muted md:col-span-2" />
			</div>

			<div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-brand/5">
				<div className="hidden h-14 items-center bg-secondary/60 md:flex" />
				{Array.from({ length: 4 }).map((_, index) => (
					<div
						key={index}
						className="flex items-center gap-4 border-t border-border/80 px-5 py-4 first:border-t-0"
					>
						<div className="h-4 w-36 max-w-full animate-pulse rounded bg-muted" />
						<div className="h-4 w-16 animate-pulse rounded bg-muted" />
						<div className="hidden h-4 w-32 animate-pulse rounded bg-muted sm:block" />
						<div className="ml-auto h-6 w-16 animate-pulse rounded-full bg-muted" />
					</div>
				))}
			</div>
		</div>
	);
}
