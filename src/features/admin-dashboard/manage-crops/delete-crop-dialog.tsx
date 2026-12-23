"use client";

import { useState } from "react";
import { CircleAlert, LoaderCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteCrop, type Crop } from "@/features/crops";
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
import { getAccessToken } from "./get-access-token";
import { getErrorMessage } from "./get-error-message";

type DeleteCropDialogProps = {
	crop: Crop;
	onOpenChange: (open: boolean) => void;
	onDeleted: (crop: Crop) => void;
};

export function DeleteCropDialog({
	crop,
	onOpenChange,
	onDeleted,
}: DeleteCropDialogProps) {
	const [isDeleting, setIsDeleting] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const handleDelete = async () => {
		if (isDeleting) return;

		setIsDeleting(true);
		setError(null);

		try {
			const token = await getAccessToken();
			const result = await deleteCrop(crop._id, token);
			onDeleted(result.data);
		} catch (caughtError) {
			const message = getErrorMessage(
				caughtError,
				"Please check your connection and try again.",
			);
			setError(message);
			toast.error("Unable to delete crop", { description: message });
		} finally {
			setIsDeleting(false);
		}
	};

	return (
		<AlertDialog
			open
			onOpenChange={(nextOpen) => {
				if (!isDeleting) onOpenChange(nextOpen);
			}}
		>
			<AlertDialogContent className="gap-0 overflow-hidden rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl shadow-brand/10 ring-0 sm:max-w-md">
				<div className="p-6 sm:p-7">
					<AlertDialogHeader className="gap-3">
						<AlertDialogMedia className="mb-1 rounded-2xl bg-destructive/10 text-destructive">
							<Trash2 aria-hidden="true" />
						</AlertDialogMedia>
						<AlertDialogTitle className="font-heading text-2xl leading-tight font-semibold tracking-tight text-foreground">
							Delete {crop.name}?
						</AlertDialogTitle>
						<AlertDialogDescription className="text-sm leading-relaxed text-muted-foreground">
							This removes the crop from the master list. Operators will no
							longer be able to create new batches with it. This action cannot
							be undone.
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
						disabled={isDeleting}
						className="h-11 rounded-full border-border bg-background px-5 text-sm font-semibold"
					>
						Cancel
					</AlertDialogCancel>
					<AlertDialogAction
						variant="destructive"
						disabled={isDeleting}
						aria-busy={isDeleting}
						onClick={handleDelete}
						className="h-11 rounded-full bg-destructive px-5 text-sm font-semibold text-white hover:bg-destructive/90"
					>
						{isDeleting ? (
							<>
								<LoaderCircle
									className="size-4 animate-spin"
									aria-hidden="true"
								/>
								Deleting...
							</>
						) : (
							<>
								<Trash2 className="size-4" aria-hidden="true" />
								Delete crop
							</>
						)}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
