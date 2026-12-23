"use client";

import { CircleAlert, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type UsersLoadErrorProps = {
	message: string;
	onRetry: () => void;
};

export function UsersLoadError({ message, onRetry }: UsersLoadErrorProps) {
	return (
		<section className="space-y-7">
			<div>
				<h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl">
					Manage users
				</h1>
				<p className="mt-2 text-base text-muted-foreground">
					Verify farmer groups before they can post batches.
				</p>
			</div>

			<div
				role="alert"
				className="flex flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-sm shadow-brand/5"
			>
				<div className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
					<CircleAlert className="size-7" aria-hidden="true" />
				</div>
				<h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
					We couldn&apos;t load the users
				</h2>
				<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
					{message}
				</p>
				<Button
					type="button"
					onClick={onRetry}
					className="mt-6 h-11 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand/90"
				>
					<RefreshCw className="size-4" aria-hidden="true" />
					Try again
				</Button>
			</div>
		</section>
	);
}
