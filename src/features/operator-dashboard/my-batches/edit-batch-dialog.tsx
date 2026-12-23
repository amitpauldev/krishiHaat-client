"use client";

import { useState, type FormEvent } from "react";
import { LoaderCircle, Save } from "lucide-react";
import { toast } from "sonner";
import { FormField } from "@/components/shared/auth/form-field";
import { BD_DISTRICTS } from "@/components/shared/auth/bd-districts";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { updateBatch, type Batch, type UpdateBatchInput } from "@/features/batches";
import { authClient } from "@/lib/authentication/auth-client";

const INPUT_CLASS =
	"h-11 rounded-xl border-border bg-background px-3.5 text-sm shadow-none placeholder:text-muted-foreground/60 focus-visible:border-brand focus-visible:ring-brand/20";
const SELECT_CLASS =
	"h-11 w-full rounded-xl border-border bg-background px-3.5 text-sm shadow-none focus-visible:border-brand focus-visible:ring-brand/20 data-placeholder:text-muted-foreground/60";

function getMinimumHarvestDate() {
	const tomorrow = new Date();
	tomorrow.setDate(tomorrow.getDate() + 1);
	const year = tomorrow.getFullYear();
	const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
	const day = String(tomorrow.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

export function EditBatchDialog({
	batch,
	onOpenChange,
	onUpdated,
}: {
	batch: Batch;
	onOpenChange: (open: boolean) => void;
	onUpdated: (batch: Batch) => void;
}) {
	const [title, setTitle] = useState(batch.title);
	const [description, setDescription] = useState(batch.description);
	const [district, setDistrict] = useState(batch.district);
	const [harvestDate, setHarvestDate] = useState(batch.harvestDate.slice(0, 10));
	const [totalKg, setTotalKg] = useState(String(batch.totalKg));
	const [pricePerKg, setPricePerKg] = useState(String(batch.pricePerKg));
	const [minOrderKg, setMinOrderKg] = useState(String(batch.minOrderKg));
	const [deliveryCharge, setDeliveryCharge] = useState(
		String(batch.deliveryCharge),
	);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [isSaving, setIsSaving] = useState(false);
	const soldKg = Math.max(0, batch.totalKg - batch.availableKg);

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (isSaving) return;

		const total = Number(totalKg);
		const price = Number(pricePerKg);
		const minimumOrder = Number(minOrderKg);
		const delivery = Number(deliveryCharge);

		if (harvestDate < getMinimumHarvestDate()) {
			setErrorMessage("Choose a harvest date after today.");
			return;
		}
		if (!Number.isInteger(total) || total < Math.max(1, soldKg)) {
			setErrorMessage(
				`Total kg must be a whole number and cannot be less than the ${soldKg} kg already sold.`,
			);
			return;
		}
		if (!Number.isFinite(price) || price <= 0) {
			setErrorMessage("Price per kg must be greater than zero.");
			return;
		}
		if (
			!Number.isInteger(minimumOrder) ||
			minimumOrder < 1 ||
			minimumOrder > total
		) {
			setErrorMessage("Minimum order must be a whole number within the total kg.");
			return;
		}
		if (!Number.isFinite(delivery) || delivery < 0) {
			setErrorMessage("Delivery charge cannot be negative.");
			return;
		}
		if (!title.trim() || !description.trim() || !district) {
			setErrorMessage("Complete all required fields.");
			return;
		}

		setErrorMessage(null);
		setIsSaving(true);
		try {
			const { data, error } = await authClient.token();
			if (error || !data?.token) {
				throw new Error(error?.message || "Your session has expired. Please sign in again.");
			}

			const payload: UpdateBatchInput = {
				title: title.trim(),
				description: description.trim(),
				district,
				harvestDate,
				totalKg: total,
				pricePerKg: price,
				minOrderKg: minimumOrder,
				deliveryCharge: delivery,
			};
			const result = await updateBatch(batch._id, payload, data.token);
			toast.success(result.message || "Batch updated successfully.");
			onUpdated(result.data);
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: "Please check your connection and try again.";
			setErrorMessage(message);
			toast.error("Unable to update batch", { description: message });
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<Dialog
			open
			onOpenChange={(nextOpen) => {
				if (!isSaving) onOpenChange(nextOpen);
			}}
		>
			<DialogContent className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl shadow-brand/10 ring-0 sm:max-w-2xl">
				<DialogHeader className="border-b border-border/70 px-6 py-5 sm:px-7">
					<DialogTitle className="font-heading text-2xl font-semibold tracking-tight text-foreground">
						Edit batch
					</DialogTitle>
					<DialogDescription className="text-sm text-muted-foreground">
						Update this open batch. You have sold {soldKg} kg, so total kg
						cannot be set below that amount.
					</DialogDescription>
				</DialogHeader>

				<form onSubmit={handleSubmit}>
					<div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-7">
						<FormField id="edit-batch-title" label="Batch title" className="sm:col-span-2">
							<Input
								id="edit-batch-title"
								value={title}
								onChange={(event) => {
									setTitle(event.target.value);
									setErrorMessage(null);
								}}
								maxLength={120}
								required
								disabled={isSaving}
								className={INPUT_CLASS}
							/>
						</FormField>
						<FormField id="edit-batch-description" label="Description" className="sm:col-span-2">
							<Textarea
								id="edit-batch-description"
								value={description}
								onChange={(event) => {
									setDescription(event.target.value);
									setErrorMessage(null);
								}}
								maxLength={1000}
								rows={3}
								required
								disabled={isSaving}
								className="min-h-24 resize-y rounded-xl border-border bg-background px-3.5 py-3 text-sm shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
							/>
						</FormField>
						<FormField id="edit-batch-district" label="District">
							<Select
								value={district}
								disabled={isSaving}
								onValueChange={(value) => {
									if (value) {
										setDistrict(value);
										setErrorMessage(null);
									}
								}}
							>
								<SelectTrigger id="edit-batch-district" className={SELECT_CLASS}>
									<SelectValue placeholder="Choose a district" />
								</SelectTrigger>
								<SelectContent className="max-h-72 rounded-xl">
									{BD_DISTRICTS.map((name) => (
										<SelectItem key={name} value={name} className="rounded-lg py-2 pl-3">
											{name}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</FormField>
						<FormField id="edit-batch-harvest-date" label="Harvest date">
							<Input
								id="edit-batch-harvest-date"
								type="date"
								value={harvestDate}
								min={getMinimumHarvestDate()}
								onChange={(event) => {
									setHarvestDate(event.target.value);
									setErrorMessage(null);
								}}
								required
								disabled={isSaving}
								className={INPUT_CLASS}
							/>
						</FormField>
						<FormField id="edit-batch-total" label="Total kg">
							<Input
								id="edit-batch-total"
								type="number"
								min={Math.max(1, soldKg)}
								step="1"
								value={totalKg}
								onChange={(event) => {
									setTotalKg(event.target.value);
									setErrorMessage(null);
								}}
								required
								disabled={isSaving}
								className={INPUT_CLASS}
							/>
						</FormField>
						<FormField id="edit-batch-price" label="Price per kg (BDT)">
							<Input
								id="edit-batch-price"
								type="number"
								min="0.01"
								step="0.01"
								value={pricePerKg}
								onChange={(event) => {
									setPricePerKg(event.target.value);
									setErrorMessage(null);
								}}
								required
								disabled={isSaving}
								className={INPUT_CLASS}
							/>
						</FormField>
						<FormField id="edit-batch-minimum" label="Minimum order (kg)">
							<Input
								id="edit-batch-minimum"
								type="number"
								min="1"
								step="1"
								value={minOrderKg}
								onChange={(event) => {
									setMinOrderKg(event.target.value);
									setErrorMessage(null);
								}}
								required
								disabled={isSaving}
								className={INPUT_CLASS}
							/>
						</FormField>
						<FormField id="edit-batch-delivery" label="Delivery charge (BDT)">
							<Input
								id="edit-batch-delivery"
								type="number"
								min="0"
								step="0.01"
								value={deliveryCharge}
								onChange={(event) => {
									setDeliveryCharge(event.target.value);
									setErrorMessage(null);
								}}
								required
								disabled={isSaving}
								className={INPUT_CLASS}
							/>
						</FormField>
					</div>

					{errorMessage ? (
						<p
							role="alert"
							className="mx-6 mb-4 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive sm:mx-7"
						>
							{errorMessage}
						</p>
					) : null}

					<DialogFooter className="mx-0 mb-0 rounded-b-3xl border-t border-border/70 bg-muted/30 px-6 py-4 sm:px-7">
						<Button
							type="button"
							variant="outline"
							disabled={isSaving}
							onClick={() => onOpenChange(false)}
							className="h-10 rounded-full border-border bg-background px-5 text-sm font-semibold"
						>
							Keep editing
						</Button>
						<Button
							type="submit"
							disabled={isSaving}
							className="h-10 rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-light"
						>
							{isSaving ? (
								<LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
							) : (
								<Save className="size-4" aria-hidden="true" />
							)}
							{isSaving ? "Saving..." : "Save changes"}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
