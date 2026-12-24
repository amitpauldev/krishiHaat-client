export function PaymentStatCard({
	label,
	value,
	caption,
}: {
	label: string;
	value: number;
	caption: string;
}) {
	return (
		<div className="flex flex-col rounded-3xl border border-border bg-card p-5 shadow-sm shadow-brand/5 sm:p-6">
			<p className="text-xs font-medium text-muted-foreground sm:text-sm">
				{label}
			</p>
			<p className="mt-3 font-heading text-4xl leading-none font-semibold tracking-tight text-foreground">
				{value}
			</p>
			<p className="mt-3 text-xs text-muted-foreground">{caption}</p>
		</div>
	);
}
