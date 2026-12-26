import Link from "next/link";
import { Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OverviewHeader({ name }: { name: string }) {
	return (
		<header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
			<div className="min-w-0">
				<h1 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">
					{name ? `Welcome back, ${name}` : "Welcome back"}
				</h1>
				<p className="mt-2 text-sm text-muted-foreground sm:text-base">
					Your pre-orders, spending and upcoming harvests.
				</p>
			</div>

			<Button
				render={<Link href="/batches" />}
				nativeButton={false}
				className="h-11 shrink-0 self-start rounded-full bg-brand px-5 text-sm font-semibold text-white shadow-sm shadow-brand/15 hover:bg-brand-light"
			>
				<Sprout className="size-4" aria-hidden="true" />
				Browse harvests
			</Button>
		</header>
	);
}
