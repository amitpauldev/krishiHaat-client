"use client";

import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/authentication/auth-client";
import { MyBatchesContent } from "./my-batches-content";
import { useMyBatches } from "./use-my-batches";

export function MyBatchesManager() {
	const router = useRouter();
	const { data: session, isPending: isSessionPending } = authClient.useSession();
	const operatorEmail = session?.user?.email?.trim().toLowerCase();
	const batchesPage = useMyBatches(operatorEmail);

	if (isSessionPending) {
		return (
			<div className="flex min-h-72 items-center justify-center">
				<LoaderCircle className="size-6 animate-spin text-brand" aria-hidden="true" />
				<span className="sr-only">Loading your batches...</span>
			</div>
		);
	}

	if (!operatorEmail) {
		return (
			<div className="rounded-3xl border border-border bg-card p-8 text-center">
				<h1 className="font-heading text-2xl font-semibold">Sign in to continue</h1>
				<p className="mt-2 text-sm text-muted-foreground">
					Sign in with your operator account to view your batches.
				</p>
			</div>
		);
	}

	return (
		<MyBatchesContent
			{...batchesPage}
			onViewOrders={(batch) =>
				router.push(`/dashboard/operator/my-batches/${batch._id}`)
			}
		/>
	);
}
