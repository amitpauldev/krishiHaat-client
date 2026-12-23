"use client";

import Image from "next/image";
import {
	useEffect,
	useState,
	type ChangeEvent,
	type FormEvent,
} from "react";
import {
	ImagePlus,
	LoaderCircle,
	PackagePlus,
	ShieldCheck,
	Upload,
} from "lucide-react";
import { toast } from "sonner";
import { FormField } from "@/components/shared/auth/form-field";
import { BD_DISTRICTS } from "@/components/shared/auth/bd-districts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createBatch, type CreateBatchInput } from "@/features/batches";
import { getAllCrops, type Crop } from "@/features/crops";
import { authClient } from "@/lib/authentication/auth-client";
import { uploadToAppwrite } from "@/lib/appwrite/action";
import { compressFile } from "@/lib/appwrite/compressFile";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const INPUT_CLASS =
	"h-11 rounded-xl border-border bg-background px-3.5 text-sm shadow-none placeholder:text-muted-foreground/60 focus-visible:border-brand focus-visible:ring-brand/20";
const SELECT_CLASS =
	"h-11 w-full rounded-xl border-border bg-background px-3.5 text-sm shadow-none focus-visible:border-brand focus-visible:ring-brand/20 data-placeholder:text-muted-foreground/60";
const TEXTAREA_CLASS =
	"min-h-24 resize-y rounded-xl border-border bg-background px-3.5 py-3 text-sm shadow-none placeholder:text-muted-foreground/60 focus-visible:border-brand focus-visible:ring-brand/20";

function getMinimumHarvestDate() {
	const tomorrow = new Date();
	tomorrow.setDate(tomorrow.getDate() + 1);
	const year = tomorrow.getFullYear();
	const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
	const day = String(tomorrow.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

export function AddBatchForm() {
	const { data: session, isPending: isSessionPending } = authClient.useSession();
	const [crops, setCrops] = useState<Crop[]>([]);
	const [isLoadingCrops, setIsLoadingCrops] = useState(true);
	const [cropLoadError, setCropLoadError] = useState<string | null>(null);
	const [cropRequest, setCropRequest] = useState(0);
	const [cropId, setCropId] = useState("");
	const [district, setDistrict] = useState("");
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [harvestDate, setHarvestDate] = useState("");
	const [totalKg, setTotalKg] = useState("");
	const [pricePerKg, setPricePerKg] = useState("");
	const [minOrderKg, setMinOrderKg] = useState("");
	const [deliveryCharge, setDeliveryCharge] = useState("120");
	const [selectedImage, setSelectedImage] = useState<File | null>(null);
	const [imagePreview, setImagePreview] = useState<string | null>(null);
	const [imageError, setImageError] = useState<string | null>(null);
	const [formError, setFormError] = useState<string | null>(null);
	const [isProcessingImage, setIsProcessingImage] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const operator = session?.user;
	const farmName =
		operator && "farmName" in operator && typeof operator.farmName === "string"
			? operator.farmName
			: "";
	const isVerifiedOperator =
		operator?.role === "operator" && operator.isVerified === true;
	const selectedCrop = crops.find((crop) => crop._id === cropId);
	const isBusy = isProcessingImage || isSubmitting;

	useEffect(() => {
		if (!isVerifiedOperator) {
			return;
		}

		let isCurrent = true;

		async function loadCrops() {
			setIsLoadingCrops(true);
			setCropLoadError(null);
			try {
				const result = await getAllCrops({ isActive: true });
				if (isCurrent) setCrops(result.data);
			} catch (error) {
				if (isCurrent) {
					setCropLoadError(
						error instanceof Error
							? error.message
							: "Unable to load available crops.",
					);
				}
			} finally {
				if (isCurrent) setIsLoadingCrops(false);
			}
		}

		void loadCrops();
		return () => {
			isCurrent = false;
		};
	}, [cropRequest, isVerifiedOperator]);

	useEffect(() => {
		if (!imagePreview) return;
		return () => URL.revokeObjectURL(imagePreview);
	}, [imagePreview]);

	const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
		const rawFile = event.target.files?.[0];
		event.target.value = "";
		if (!rawFile || !isVerifiedOperator) return;

		setImageError(null);
		setFormError(null);
		if (!rawFile.type.startsWith("image/")) {
			setImageError("Choose an image file.");
			return;
		}
		if (rawFile.size > MAX_IMAGE_SIZE) {
			setImageError("Batch images must be 10 MB or smaller.");
			return;
		}

		setIsProcessingImage(true);
		try {
			const compressedFile = await compressFile(rawFile);
			setSelectedImage(compressedFile);
			setImagePreview(URL.createObjectURL(compressedFile));
		} catch (error) {
			setImageError(
				error instanceof Error
					? error.message
					: "Couldn't process that image. Try another file.",
			);
		} finally {
			setIsProcessingImage(false);
		}
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (isBusy || !isVerifiedOperator) return;

		const total = Number(totalKg);
		const minimumOrder = Number(minOrderKg);
		const price = Number(pricePerKg);
		const delivery = Number(deliveryCharge);

		if (!cropId || !district) {
			setFormError("Choose a crop and district to continue.");
			return;
		}
		if (harvestDate < getMinimumHarvestDate()) {
			setFormError("Choose a harvest date after today.");
			return;
		}
		if (
			!Number.isInteger(total) ||
			total < 1 ||
			!Number.isInteger(minimumOrder) ||
			minimumOrder < 1 ||
			minimumOrder > total
		) {
			setFormError(
				"Enter a valid whole-number quantity and minimum order (no more than the total kg).",
			);
			return;
		}
		if (!Number.isFinite(price) || price <= 0) {
			setFormError("Price per kg must be greater than zero.");
			return;
		}
		if (!Number.isFinite(delivery) || delivery < 0) {
			setFormError("Delivery charge cannot be negative.");
			return;
		}
		if (!title.trim() || !description.trim()) {
			setFormError("Batch title and description are required.");
			return;
		}
		if (!selectedCrop?.image?.trim() && !selectedImage) {
			setFormError("The selected crop does not have an illustration image.");
			return;
		}

		setFormError(null);
		setIsSubmitting(true);
		try {
			let imageUrl = selectedCrop?.image?.trim() ?? "";
			if (selectedImage) {
				const formData = new FormData();
				formData.set("file", selectedImage);
				const uploadResult = await uploadToAppwrite(formData);
				imageUrl = uploadResult.url;
			}

			const { data: tokenData, error: tokenError } = await authClient.token();
			if (tokenError || !tokenData?.token) {
				throw new Error(
					tokenError?.message || "Your session has expired. Please sign in again.",
				);
			}

			const payload: CreateBatchInput = {
				cropId,
				title: title.trim(),
				description: description.trim(),
				image: imageUrl,
				district,
				harvestDate,
				totalKg: total,
				pricePerKg: price,
				minOrderKg: minimumOrder,
				deliveryCharge: delivery,
			};
			const result = await createBatch(payload, tokenData.token);
			toast.success(result.message || "Batch created successfully.");
			setCropId("");
			setDistrict("");
			setTitle("");
			setDescription("");
			setHarvestDate("");
			setTotalKg("");
			setPricePerKg("");
			setMinOrderKg("");
			setDeliveryCharge("120");
			setSelectedImage(null);
			setImagePreview(null);
			setImageError(null);
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: "Please check your connection and try again.";
			setFormError(message);
			toast.error("Unable to create batch", { description: message });
		} finally {
			setIsSubmitting(false);
		}
	};

	if (isSessionPending) {
		return (
			<div className="flex min-h-72 items-center justify-center">
				<LoaderCircle className="size-6 animate-spin text-brand" aria-hidden="true" />
				<span className="sr-only">Loading operator details...</span>
			</div>
		);
	}

	if (!operator || operator.role !== "operator") {
		return (
			<AccessNotice
				title="Operator access only"
				description="Sign in with an operator account to create a harvest batch."
			/>
		);
	}

	if (!isVerifiedOperator) {
		return (
			<AccessNotice
				title="Your account is under review"
				description="Your operator account is being reviewed. You can create batches once it’s verified. Reviews typically take up to 24 hours."
			/>
		);
	}

	return (
		<section className="mx-auto w-full max-w-4xl">
			<header className="mb-5">
				<p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">
					Harvest management
				</p>
				<h1 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
					Create a batch
				</h1>
				<p className="mt-2 text-sm text-muted-foreground">
					Add your harvest details and make it available to buyers.
				</p>
			</header>

			<form
				onSubmit={handleSubmit}
				className="space-y-5 rounded-3xl border border-border bg-card p-5 shadow-sm shadow-brand/5 sm:p-7"
			>
				<div className="grid gap-5 sm:grid-cols-2">
					<FormField id="batch-crop" label="Crop">
						<Select
							value={cropId}
							disabled={isLoadingCrops || isBusy || crops.length === 0}
							onValueChange={(value) => {
								if (value) {
									setCropId(value);
									setFormError(null);
								}
							}}
						>
							<SelectTrigger id="batch-crop" className={SELECT_CLASS}>
								<SelectValue>
									{(value: string | null) =>
										crops.find((crop) => crop._id === value)?.name ??
										(isLoadingCrops
											? "Loading crops..."
											: crops.length
												? "Choose a crop"
												: "No active crops available")
									}
								</SelectValue>
							</SelectTrigger>
							<SelectContent className="max-h-72 rounded-xl">
								{crops.map((crop) => (
									<SelectItem
										key={crop._id}
										value={crop._id}
										className="rounded-lg py-2 pl-3"
									>
										{crop.name} ({crop.category})
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						{cropLoadError ? (
							<div className="flex items-center justify-between gap-3 text-xs text-destructive">
								<span>{cropLoadError}</span>
								<button
									type="button"
									className="shrink-0 font-semibold underline underline-offset-2"
									onClick={() => setCropRequest((current) => current + 1)}
								>
									Retry
								</button>
							</div>
						) : null}
					</FormField>

					<FormField id="batch-district" label="District">
						<Select
							value={district}
							disabled={isBusy}
							onValueChange={(value) => {
								if (value) {
									setDistrict(value);
									setFormError(null);
								}
							}}
						>
							<SelectTrigger id="batch-district" className={SELECT_CLASS}>
								<SelectValue placeholder="Choose a district" />
							</SelectTrigger>
							<SelectContent className="max-h-72 rounded-xl">
								{BD_DISTRICTS.map((name) => (
									<SelectItem
										key={name}
										value={name}
										className="rounded-lg py-2 pl-3"
									>
										{name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormField>
				</div>

				<FormField id="batch-title" label="Batch title">
					<Input
						id="batch-title"
						value={title}
						onChange={(event) => {
							setTitle(event.target.value);
							setFormError(null);
						}}
						placeholder="e.g. Rajshahi Himsagar, early harvest"
						maxLength={120}
						required
						disabled={isBusy}
						className={INPUT_CLASS}
					/>
				</FormField>

				<FormField id="batch-description" label="Description">
					<Textarea
						id="batch-description"
						value={description}
						onChange={(event) => {
							setDescription(event.target.value);
							setFormError(null);
						}}
						placeholder="Describe your harvest, grading, packaging, or other details buyers should know."
						maxLength={1000}
						rows={4}
						required
						disabled={isBusy}
						className={TEXTAREA_CLASS}
					/>
				</FormField>

				<div className="grid gap-5 sm:grid-cols-2">
					<FormField id="batch-harvest-date" label="Harvest date">
						<Input
							id="batch-harvest-date"
							type="date"
							value={harvestDate}
							min={getMinimumHarvestDate()}
							onChange={(event) => {
								setHarvestDate(event.target.value);
								setFormError(null);
							}}
							required
							disabled={isBusy}
							className={INPUT_CLASS}
						/>
					</FormField>
					<FormField id="batch-total-kg" label="Total kg">
						<Input
							id="batch-total-kg"
							type="number"
							min="1"
							step="1"
							value={totalKg}
							onChange={(event) => {
								setTotalKg(event.target.value);
								setFormError(null);
							}}
							required
							disabled={isBusy}
							className={INPUT_CLASS}
						/>
					</FormField>
					<FormField id="batch-price" label="Price per kg (BDT)">
						<Input
							id="batch-price"
							type="number"
							min="0.01"
							step="0.01"
							value={pricePerKg}
							onChange={(event) => {
								setPricePerKg(event.target.value);
								setFormError(null);
							}}
							required
							disabled={isBusy}
							className={INPUT_CLASS}
						/>
					</FormField>
					<FormField id="batch-min-order" label="Minimum order (kg)">
						<Input
							id="batch-min-order"
							type="number"
							min="1"
							step="1"
							value={minOrderKg}
							onChange={(event) => {
								setMinOrderKg(event.target.value);
								setFormError(null);
							}}
							required
							disabled={isBusy}
							className={INPUT_CLASS}
						/>
					</FormField>
					<FormField id="batch-delivery" label="Delivery charge (BDT)">
						<Input
							id="batch-delivery"
							type="number"
							min="0"
							step="0.01"
							value={deliveryCharge}
							onChange={(event) => {
								setDeliveryCharge(event.target.value);
								setFormError(null);
							}}
							required
							disabled={isBusy}
							className={INPUT_CLASS}
						/>
					</FormField>
				</div>

				<div className="space-y-2">
					<Label className="text-sm leading-none font-semibold text-foreground">
						Batch image
					</Label>
					<div className="flex flex-col gap-4 sm:flex-row sm:items-center">
						<div className="flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-secondary/60">
							{imagePreview ? (
								<Image
									src={imagePreview}
									alt="Selected batch image preview"
									width={112}
									height={112}
									unoptimized
									className="size-full object-cover"
								/>
							) : (
								<div className="flex flex-col items-center gap-2 text-center text-xs text-muted-foreground">
									<ImagePlus className="size-5" aria-hidden="true" />
									<span>No image yet</span>
								</div>
							)}
						</div>
						<div className="space-y-2">
							<input
								id="batch-image"
								type="file"
								accept="image/*"
								className="sr-only"
								disabled={isBusy}
								onChange={handleImageChange}
							/>
							<Label
								htmlFor="batch-image"
								className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary ${
									isBusy ? "pointer-events-none opacity-60" : ""
								}`}
							>
								{isProcessingImage ? (
									<LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
								) : (
									<Upload className="size-4" aria-hidden="true" />
								)}
								{isProcessingImage ? "Preparing image..." : "Upload image"}
							</Label>
							<p className="text-xs text-muted-foreground">
								Optional. Without a photo, the selected crop illustration is used.
							</p>
							{imageError ? (
								<p role="alert" className="text-xs font-medium text-destructive">
									{imageError}
								</p>
							) : null}
						</div>
					</div>
				</div>

				<div className="grid gap-5 border-t border-border/70 pt-5 sm:grid-cols-2">
					<FormField id="operator-name" label="Operator">
						<Input
							id="operator-name"
							value={[operator?.name, farmName].filter(Boolean).join(", ")}
							readOnly
							className={`${INPUT_CLASS} bg-secondary/70 text-muted-foreground`}
						/>
					</FormField>
					<FormField id="operator-email" label="Operator email">
						<Input
							id="operator-email"
							value={operator?.email ?? ""}
							readOnly
							className={`${INPUT_CLASS} bg-secondary/70 text-muted-foreground`}
						/>
					</FormField>
				</div>

				{formError ? (
					<p role="alert" className="rounded-xl bg-destructive/5 px-4 py-3 text-sm text-destructive">
						{formError}
					</p>
				) : null}

				<div className="flex justify-end border-t border-border/70 pt-5">
					<Button
						type="submit"
						disabled={isBusy || isLoadingCrops || !operator}
						className="h-10 rounded-full bg-harvest px-6 font-semibold text-foreground hover:bg-harvest/85"
					>
						{isSubmitting ? (
							<LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
						) : (
							<PackagePlus className="size-4" aria-hidden="true" />
						)}
						{isSubmitting ? "Creating batch..." : "Create batch"}
					</Button>
				</div>
			</form>
		</section>
	);
}

function AccessNotice({
	title,
	description,
}: {
	title: string;
	description: string;
}) {
	return (
		<section className="mx-auto flex min-h-80 w-full max-w-3xl items-center justify-center">
			<div className="w-full rounded-3xl border border-border bg-card px-6 py-10 text-center shadow-sm shadow-brand/5 sm:px-10">
				<div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
					<ShieldCheck className="size-7" aria-hidden="true" />
				</div>
				<h1 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
					{title}
				</h1>
				<p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
					{description}
				</p>
			</div>
		</section>
	);
}
