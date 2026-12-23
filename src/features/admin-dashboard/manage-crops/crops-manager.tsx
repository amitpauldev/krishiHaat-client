"use client";

import { useState } from "react";
import { Plus, Sprout } from "lucide-react";
import { toast } from "sonner";
import { updateCrop, type Crop } from "@/features/crops";
import { Button } from "@/components/ui/button";
import { CropFormDialog } from "./crop-form-dialog";
import { CropsTable } from "./crops-table";
import { DeleteCropDialog } from "./delete-crop-dialog";
import { getAccessToken } from "./get-access-token";
import { getErrorMessage } from "./get-error-message";

type CropsManagerProps = {
	initialCrops: Crop[];
};

type FormState = {
	crop: Crop | null;
};

export function CropsManager({ initialCrops }: CropsManagerProps) {
	const [crops, setCrops] = useState(initialCrops);
	const [formState, setFormState] = useState<FormState | null>(null);
	const [deleteTarget, setDeleteTarget] = useState<Crop | null>(null);
	const [togglingIds, setTogglingIds] = useState<Set<string>>(() => new Set());

	const handleSaved = (savedCrop: Crop, mode: "create" | "update") => {
		setCrops((current) => {
			if (mode === "create") {
				return [
					savedCrop,
					...current.filter((item) => item._id !== savedCrop._id),
				];
			}

			return current.map((item) =>
				item._id === savedCrop._id ? savedCrop : item,
			);
		});
		setFormState(null);
		toast.success(
			mode === "create"
				? `${savedCrop.name} added to the crop list.`
				: `${savedCrop.name} updated.`,
		);
	};

	const handleToggleStatus = async (crop: Crop) => {
		if (togglingIds.has(crop._id)) return;

		setTogglingIds((current) => new Set(current).add(crop._id));

		try {
			const token = await getAccessToken();
			const result = await updateCrop(
				crop._id,
				{ isActive: !crop.isActive },
				token,
			);

			setCrops((current) =>
				current.map((item) =>
					item._id === crop._id ? result.data : item,
				),
			);
			toast.success(
				`${result.data.name} ${result.data.isActive ? "activated" : "deactivated"}.`,
			);
		} catch (error) {
			toast.error("Unable to update crop status", {
				description: getErrorMessage(
					error,
					"Please check your connection and try again.",
				),
			});
		} finally {
			setTogglingIds((current) => {
				const next = new Set(current);
				next.delete(crop._id);
				return next;
			});
		}
	};

	const handleDeleted = (deletedCrop: Crop) => {
		setCrops((current) =>
			current.filter((item) => item._id !== deletedCrop._id),
		);
		setDeleteTarget(null);
		toast.success(`${deletedCrop.name} deleted.`);
	};

	return (
		<section className="space-y-7">
			<div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl">
						Manage crops
					</h1>
					<p className="mt-2 text-base text-muted-foreground">
						The master list operators create batches from.
					</p>
				</div>
				<Button
					type="button"
					onClick={() => setFormState({ crop: null })}
					className="h-12 w-full rounded-full bg-harvest px-7 text-[15px] font-semibold text-foreground shadow-[0_12px_24px_-14px_rgba(233,162,59,0.95)] hover:bg-[#dfa035] sm:w-auto"
				>
					<Plus className="size-4" aria-hidden="true" />
					Add a crop
				</Button>
			</div>

			{crops.length > 0 ? (
				<CropsTable
					crops={crops}
					togglingIds={togglingIds}
					onEdit={(crop) => setFormState({ crop })}
					onToggleStatus={handleToggleStatus}
					onDelete={(crop) => setDeleteTarget(crop)}
				/>
			) : (
				<div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center shadow-sm shadow-brand/5">
					<div className="flex size-16 items-center justify-center rounded-2xl bg-secondary text-brand">
						<Sprout className="size-8" aria-hidden="true" />
					</div>
					<h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
						No crops in the master list yet
					</h2>
					<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
						Add the first crop so operators can start creating batches from it.
					</p>
					<Button
						type="button"
						onClick={() => setFormState({ crop: null })}
						className="mt-6 h-11 rounded-full bg-harvest px-6 text-sm font-semibold text-foreground shadow-[0_12px_24px_-14px_rgba(233,162,59,0.95)] hover:bg-[#dfa035]"
					>
						<Plus className="size-4" aria-hidden="true" />
						Add a crop
					</Button>
				</div>
			)}

			{formState ? (
				<CropFormDialog
					crop={formState.crop}
					onOpenChange={(open) => {
						if (!open) setFormState(null);
					}}
					onSaved={handleSaved}
				/>
			) : null}

			{deleteTarget ? (
				<DeleteCropDialog
					crop={deleteTarget}
					onOpenChange={(open) => {
						if (!open) setDeleteTarget(null);
					}}
					onDeleted={handleDeleted}
				/>
			) : null}
		</section>
	);
}
