import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OverviewEmpty() {
	return (
		<div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-sm shadow-brand/5">
			<div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
				<Sprout className="size-7" aria-hidden="true" />
			</div>
			<h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
				Start your first pre-order
			</h2>
			<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
				You haven&apos;t pre-ordered any harvests yet. Browse fresh batches to
				fill your basket and track your spending here.
			</p>
			<Button
				render={<Link href="/batches" />}
				nativeButton={false}
				className="mt-6 h-11 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-light"
			>
				Browse harvests
				<ArrowRight className="size-4" aria-hidden="true" />
			</Button>
		</div>
	);
}
