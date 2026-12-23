"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { CircleAlert, LoaderCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type CropsLoadErrorProps = {
	message: string;
};

export function CropsLoadError({ message }: CropsLoadErrorProps) {
	const router = useRouter();
	const [isPending, startTransition] = useTransition();

	const handleRetry = () => {
		startTransition(() => {
			router.refresh();
		});
	};

	return (
		<section className="space-y-7">
			<div>
				<h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl">
					Manage crops
				</h1>
				<p className="mt-2 text-base text-muted-foreground">
					The master list operators create batches from.
				</p>
			</div>

			<div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-sm shadow-brand/5">
				<div className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
					<CircleAlert className="size-7" aria-hidden="true" />
				</div>
				<h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
					We couldn&apos;t load the crops
				</h2>
				<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
					{message}
				</p>
				<Button
					type="button"
					disabled={isPending}
					onClick={handleRetry}
					className="mt-6 h-11 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand/90"
				>
					{isPending ? (
						<LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
					) : (
						<RefreshCw className="size-4" aria-hidden="true" />
					)}
					{isPending ? "Trying again..." : "Try again"}
				</Button>
			</div>
		</section>
	);
}
