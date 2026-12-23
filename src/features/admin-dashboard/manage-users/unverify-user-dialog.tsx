"use client";

import { useState } from "react";
import { CircleAlert, LoaderCircle, ShieldOff } from "lucide-react";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogMedia,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { getErrorMessage } from "./get-error-message";
import type { ManagedUser } from "./user-types";
import { getUserDisplayName } from "./user-utils";
import { updateUserVerification } from "./users-api";

type UnverifyUserDialogProps = {
	user: ManagedUser;
	onOpenChange: (open: boolean) => void;
	onUnverified: (user: ManagedUser) => void;
};

export function UnverifyUserDialog({
	user,
	onOpenChange,
	onUnverified,
}: UnverifyUserDialogProps) {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const displayName = getUserDisplayName(user);

	const handleUnverify = async () => {
		if (isSubmitting) return;

		setIsSubmitting(true);
		setError(null);

		try {
			const updatedUser = await updateUserVerification(user, false);
			onUnverified(updatedUser);
		} catch (caughtError) {
			setError(
				getErrorMessage(caughtError, "Please check your connection and try again."),
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<AlertDialog
			open
			onOpenChange={(nextOpen) => {
				if (!isSubmitting) onOpenChange(nextOpen);
			}}
		>
			<AlertDialogContent className="gap-0 overflow-hidden rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl shadow-brand/10 ring-0 sm:max-w-md">
				<div className="p-6 sm:p-7">
					<AlertDialogHeader className="gap-3">
						<AlertDialogMedia className="mb-1 rounded-2xl bg-harvest/20 text-amber-700">
							<ShieldOff aria-hidden="true" />
						</AlertDialogMedia>
						<AlertDialogTitle className="font-heading text-2xl leading-tight font-semibold tracking-tight text-foreground">
							Unverify {displayName}?
						</AlertDialogTitle>
						<AlertDialogDescription className="text-sm leading-relaxed text-muted-foreground">
							They will no longer be able to post batches until an admin
							verifies them again.
						</AlertDialogDescription>
					</AlertDialogHeader>

					{error ? (
						<div
							role="alert"
							className="mt-4 flex items-start gap-2.5 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive"
						>
							<CircleAlert
								className="mt-0.5 size-4 shrink-0"
								aria-hidden="true"
							/>
							<span>{error}</span>
						</div>
					) : null}
				</div>

				<AlertDialogFooter className="mx-0 mb-0 flex-col-reverse rounded-b-3xl border-t border-border/70 bg-muted/30 px-6 py-4 sm:flex-row sm:justify-end sm:px-7">
					<AlertDialogCancel
						disabled={isSubmitting}
						className="h-11 rounded-full border-border bg-background px-5 text-sm font-semibold"
					>
						Cancel
					</AlertDialogCancel>
					<AlertDialogAction
						variant="destructive"
						disabled={isSubmitting}
						aria-busy={isSubmitting}
						onClick={handleUnverify}
						className="h-11 rounded-full bg-destructive px-5 text-sm font-semibold text-white hover:bg-destructive/90"
					>
						{isSubmitting ? (
							<>
								<LoaderCircle
									className="size-4 animate-spin"
									aria-hidden="true"
								/>
								Unverifying...
							</>
						) : (
							<>
								<ShieldOff className="size-4" aria-hidden="true" />
								Unverify user
							</>
						)}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
