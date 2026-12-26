export function OverviewLoading() {
	return (
		<div
			className="space-y-5"
			aria-busy="true"
			aria-label="Loading dashboard overview"
		>
			<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{Array.from({ length: 4 }).map((_, index) => (
					<div
						key={index}
						className="min-h-[132px] animate-pulse rounded-3xl bg-muted"
					/>
				))}
			</div>

			<div className="h-28 animate-pulse rounded-3xl bg-muted" />

			<div className="grid gap-5 lg:grid-cols-5">
				<div className="h-80 animate-pulse rounded-3xl bg-muted lg:col-span-3" />
				<div className="h-80 animate-pulse rounded-3xl bg-muted lg:col-span-2" />
			</div>

			<div className="grid gap-5 lg:grid-cols-2">
				<div className="space-y-5">
					<div className="h-52 animate-pulse rounded-3xl bg-muted" />
					<div className="h-72 animate-pulse rounded-3xl bg-muted" />
				</div>
				<div className="min-h-[520px] animate-pulse rounded-3xl bg-muted" />
			</div>
		</div>
	);
}
