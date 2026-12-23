"use client";

import { AlertTriangle, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	AlertDialog,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogMedia,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function BatchConfirmDialog({
	action,
	title,
	deleteBlocked,
	error,
	isCheckingOrders,
	isConfirming,
	onOpenChange,
	onConfirm,
}: {
	action: "delete" | "cancel" | null;
	title: string;
	deleteBlocked: boolean;
	error: string | null;
	isCheckingOrders: boolean;
	isConfirming: boolean;
	onOpenChange: (open: boolean) => void;
	onConfirm: () => void;
}) {
	const isDeleteBlocked = action === "delete" && deleteBlocked;

	return (
		<AlertDialog
			open={action !== null}
			onOpenChange={(open) => {
				if (!isConfirming && !isCheckingOrders) onOpenChange(open);
			}}
		>
			<AlertDialogContent className="gap-0 overflow-hidden rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl shadow-brand/10 ring-0 sm:max-w-md">
				<div className="p-6 sm:p-7">
					<AlertDialogHeader className="gap-3">
						<AlertDialogMedia
							className={`mb-1 rounded-2xl ${
								action === "delete"
									? "bg-destructive/10 text-destructive"
									: "bg-harvest/15 text-[#9a6500]"
							}`}
						>
							<AlertTriangle aria-hidden="true" />
						</AlertDialogMedia>
						<AlertDialogTitle className="font-heading text-2xl leading-tight font-semibold tracking-tight text-foreground">
							{action === "delete" ? "Delete this batch?" : "Cancel this batch?"}
						</AlertDialogTitle>
						<AlertDialogDescription className="text-sm leading-relaxed text-muted-foreground">
							{action === "delete" ? (
								<>
									<strong className="font-semibold text-foreground">{title}</strong>{" "}
									will be removed. A batch with confirmed orders cannot be
									deleted; cancel it instead.
								</>
							) : (
								<>
									Cancel <strong className="font-semibold text-foreground">{title}</strong>?
									Paid confirmed orders will be marked Refund Pending.
								</>
							)}
						</AlertDialogDescription>
					</AlertDialogHeader>

					{error ? (
						<div
							role="alert"
							className="mt-4 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive"
						>
							{error}
						</div>
					) : null}
					{isCheckingOrders ? (
						<p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
							<LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
							Checking for orders that prevent deletion...
						</p>
					) : null}
				</div>

				<AlertDialogFooter className="mx-0 mb-0 flex-col-reverse rounded-b-3xl border-t border-border/70 bg-muted/30 px-6 py-4 sm:flex-row sm:justify-end sm:px-7">
					<AlertDialogCancel
						disabled={isConfirming || isCheckingOrders}
						className="h-11 rounded-full border-border bg-background px-5 text-sm font-semibold"
					>
						Keep it
					</AlertDialogCancel>
					<Button
						type="button"
						disabled={
							isConfirming ||
							isCheckingOrders ||
							action === null ||
							isDeleteBlocked
						}
						onClick={onConfirm}
						variant={action === "delete" ? "destructive" : "default"}
						className={`h-11 rounded-full px-5 text-sm font-semibold ${
							action === "cancel"
								? "bg-harvest text-foreground hover:bg-harvest/85"
								: "bg-destructive text-white hover:bg-destructive/90"
						}`}
					>
						{isConfirming ? (
							<>
								<LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
								Working...
							</>
						) : action === "delete" ? (
							"Delete batch"
						) : (
							"Cancel batch"
						)}
					</Button>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
