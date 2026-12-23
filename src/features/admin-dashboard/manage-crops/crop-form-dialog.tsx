"use client";

import {
	useEffect,
	useState,
	type ChangeEvent,
	type FormEvent,
} from "react";
import {
	CircleAlert,
	ImagePlus,
	LoaderCircle,
	Upload,
	X,
} from "lucide-react";
import { toast } from "sonner";
import {
	createCrop,
	updateCrop,
	type CreateCropInput,
	type Crop,
} from "@/features/crops";
import { FormField } from "@/components/shared/auth/form-field";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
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
import { uploadToAppwrite } from "@/lib/appwrite/action";
import { compressFile } from "@/lib/appwrite/compressFile";
import { cn } from "@/lib/utils";
import {
	CROP_CATEGORIES,
	DEFAULT_CROP_IMAGE,
	MAX_CROP_IMAGE_SIZE,
} from "./crop-constants";
import { CropThumbnail } from "./crop-thumbnail";
import { getAccessToken } from "./get-access-token";
import { getErrorMessage } from "./get-error-message";

type CropFormDialogProps = {
	crop: Crop | null;
	onOpenChange: (open: boolean) => void;
	onSaved: (crop: Crop, mode: "create" | "update") => void;
};

type FieldErrors = {
	name?: string;
	category?: string;
	season?: string;
	image?: string;
};

const FIELD_INPUT_CLASS =
	"h-12 rounded-xl border-border bg-background px-4 text-base shadow-none placeholder:text-muted-foreground/60 focus-visible:border-brand focus-visible:ring-brand/20 md:text-sm";
const SELECT_TRIGGER_CLASS =
	"h-12 w-full rounded-xl border-border bg-background px-4 py-2 text-base shadow-none focus-visible:border-brand focus-visible:ring-brand/20 data-placeholder:text-muted-foreground/60 md:text-sm";
const TEXTAREA_CLASS =
	"min-h-32 resize-y rounded-xl border-border bg-background px-4 py-3 text-base shadow-none placeholder:text-muted-foreground/60 focus-visible:border-brand focus-visible:ring-brand/20 md:text-sm";

export function CropFormDialog({
	crop,
	onOpenChange,
	onSaved,
}: CropFormDialogProps) {
	const [name, setName] = useState(crop?.name ?? "");
	const [category, setCategory] = useState(crop?.category ?? CROP_CATEGORIES[0]);
	const [season, setSeason] = useState(crop?.season ?? "");
	const [description, setDescription] = useState(crop?.description ?? "");
	const [selectedImage, setSelectedImage] = useState<File | null>(null);
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);
	const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
	const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
	const [formError, setFormError] = useState<string | null>(null);
	const [isProcessingImage, setIsProcessingImage] = useState(false);
	const [isSaving, setIsSaving] = useState(false);

	const isEditing = Boolean(crop);
	const categoryOptions: string[] = [...CROP_CATEGORIES];
	if (crop?.category && !categoryOptions.includes(crop.category)) {
		categoryOptions.push(crop.category);
	}

	const currentImage =
		previewUrl ?? uploadedImageUrl ?? crop?.image?.trim() ?? "";
	const hasImage = Boolean(currentImage);

	useEffect(() => {
		if (!previewUrl) return;
		return () => URL.revokeObjectURL(previewUrl);
	}, [previewUrl]);

	const clearFieldError = (field: keyof FieldErrors) => {
		setFieldErrors((current) => {
			if (!current[field]) return current;
			const next = { ...current };
			delete next[field];
			return next;
		});
		setFormError(null);
	};

	const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
		const rawFile = event.target.files?.[0];
		event.target.value = "";
		if (!rawFile) return;

		clearFieldError("image");

		if (!rawFile.type.startsWith("image/")) {
			setFieldErrors((current) => ({
				...current,
				image: "Choose an image file.",
			}));
			return;
		}

		if (rawFile.size > MAX_CROP_IMAGE_SIZE) {
			setFieldErrors((current) => ({
				...current,
				image: "Crop images must be 10 MB or smaller.",
			}));
			return;
		}

		setIsProcessingImage(true);
		try {
			const compressedFile = await compressFile(rawFile);
			setPreviewUrl(URL.createObjectURL(compressedFile));
			setSelectedImage(compressedFile);
			setUploadedImageUrl(null);
		} catch (error) {
			setFieldErrors((current) => ({
				...current,
				image: getErrorMessage(
					error,
					"Couldn't process that image. Try another file.",
				),
			}));
		} finally {
			setIsProcessingImage(false);
		}
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (isSaving || isProcessingImage) return;

		const nextErrors: FieldErrors = {};
		if (!name.trim()) nextErrors.name = "Crop name is required.";
		if (!category.trim()) nextErrors.category = "Choose a category.";
		if (!season.trim()) nextErrors.season = "Season is required.";

		if (Object.keys(nextErrors).length > 0) {
			setFieldErrors(nextErrors);
			setFormError("Please fix the highlighted fields.");
			return;
		}

		setFieldErrors({});
		setFormError(null);
		setIsSaving(true);

		try {
			let imageUrl = crop?.image?.trim() || "";

			if (selectedImage && !uploadedImageUrl) {
				const formData = new FormData();
				formData.set("file", selectedImage);
				const uploadResult = await uploadToAppwrite(formData);
				imageUrl = uploadResult.url;
				setUploadedImageUrl(uploadResult.url);
			} else if (uploadedImageUrl) {
				imageUrl = uploadedImageUrl;
			}

			if (!imageUrl) {
				imageUrl = DEFAULT_CROP_IMAGE;
			}

			const payload: CreateCropInput = {
				name: name.trim(),
				category: category.trim(),
				season: season.trim(),
				description: description.trim(),
				image: imageUrl,
			};

			const token = await getAccessToken();
			const result = crop
				? await updateCrop(crop._id, payload, token)
				: await createCrop(payload, token);

			onSaved(result.data, crop ? "update" : "create");
		} catch (error) {
			const message = getErrorMessage(
				error,
				"Please check your connection and try again.",
			);

			if (message.toLowerCase().includes("already exists")) {
				setFieldErrors((current) => ({ ...current, name: message }));
			}

			setFormError(message);
			toast.error(isEditing ? "Unable to update crop" : "Unable to add crop", {
				description: message,
			});
		} finally {
			setIsSaving(false);
		}
	};

	const isBusy = isSaving || isProcessingImage;

	return (
		<Dialog
			open
			onOpenChange={(nextOpen) => {
				if (!isBusy) onOpenChange(nextOpen);
			}}
		>
			<DialogContent
				showCloseButton={false}
				className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl shadow-brand/10 ring-0 sm:max-w-2xl"
			>
				<DialogHeader className="flex-row items-start justify-between gap-4 px-6 pt-6 pb-2 sm:px-8 sm:pt-7">
					<div className="min-w-0">
						<DialogTitle className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground">
							{isEditing ? "Edit crop" : "Add a crop"}
						</DialogTitle>
						<DialogDescription className="mt-1.5 text-sm text-muted-foreground">
							{isEditing
								? "Update the details operators see when creating batches."
								: "Add a crop to the master list operators create batches from."}
						</DialogDescription>
					</div>
					<DialogClose
						disabled={isBusy}
						render={
							<Button
								type="button"
								variant="ghost"
								size="icon"
								className="size-9 shrink-0 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
							/>
						}
					>
						<X className="size-5" aria-hidden="true" />
						<span className="sr-only">Close</span>
					</DialogClose>
				</DialogHeader>

				<form onSubmit={handleSubmit} noValidate>
					<div className="space-y-5 px-6 py-5 sm:px-8 sm:py-6">
						<div className="grid gap-4 sm:grid-cols-2">
							<FormField id="crop-name" label="Crop name" error={fieldErrors.name}>
								<Input
									id="crop-name"
									name="name"
									autoComplete="off"
									maxLength={100}
									placeholder="e.g. Amrapali Mango"
									value={name}
									disabled={isSaving}
									aria-invalid={Boolean(fieldErrors.name)}
									aria-describedby={
										fieldErrors.name ? "crop-name-error" : undefined
									}
									onChange={(event) => {
										setName(event.target.value);
										clearFieldError("name");
									}}
									className={FIELD_INPUT_CLASS}
								/>
							</FormField>

							<FormField
								id="crop-category"
								label="Category"
								error={fieldErrors.category}
							>
								<Select
									value={category}
									disabled={isSaving}
									onValueChange={(value) => {
										if (value) {
											setCategory(value);
											clearFieldError("category");
										}
									}}
								>
									<SelectTrigger
										id="crop-category"
										aria-invalid={Boolean(fieldErrors.category)}
										aria-describedby={
											fieldErrors.category
												? "crop-category-error"
												: undefined
										}
										className={SELECT_TRIGGER_CLASS}
									>
										<SelectValue placeholder="Choose a category" />
									</SelectTrigger>
									<SelectContent className="max-h-64 rounded-xl">
										{categoryOptions.map((option) => (
											<SelectItem
												key={option}
												value={option}
												className="rounded-lg py-2 pl-3"
											>
												{option}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</FormField>
						</div>

						<FormField id="crop-season" label="Season" error={fieldErrors.season}>
							<Input
								id="crop-season"
								name="season"
								autoComplete="off"
								maxLength={80}
								placeholder="e.g. June to August"
								value={season}
								disabled={isSaving}
								aria-invalid={Boolean(fieldErrors.season)}
								aria-describedby={
									fieldErrors.season ? "crop-season-error" : undefined
								}
								onChange={(event) => {
									setSeason(event.target.value);
									clearFieldError("season");
								}}
								className={FIELD_INPUT_CLASS}
							/>
						</FormField>

						<FormField id="crop-description" label="Description">
							<Textarea
								id="crop-description"
								name="description"
								rows={4}
								maxLength={400}
								placeholder="Tell operators what makes this crop distinctive."
								value={description}
								disabled={isSaving}
								onChange={(event) => setDescription(event.target.value)}
								className={TEXTAREA_CLASS}
							/>
						</FormField>

						<div className="space-y-2">
							<div className="flex flex-col gap-4 sm:flex-row sm:items-center">
								<div className="h-32 w-full shrink-0 sm:w-40">
									{hasImage ? (
										<CropThumbnail
											src={currentImage}
											alt={name.trim() || "Crop preview"}
											className="size-full"
										/>
									) : (
										<div className="flex size-full flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-secondary/50 text-xs font-medium text-muted-foreground">
											<ImagePlus className="size-5" aria-hidden="true" />
											No image yet
										</div>
									)}
								</div>

								<div className="min-w-0 flex-1 space-y-2.5">
									<input
										id="crop-image"
										name="image"
										type="file"
										accept="image/*"
										disabled={isBusy}
										aria-describedby="crop-image-help"
										onChange={handleImageChange}
										className="peer sr-only"
									/>
									<Label
										htmlFor="crop-image"
										className={cn(
											"inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
											isBusy && "pointer-events-none opacity-50",
										)}
									>
										{isProcessingImage ? (
											<LoaderCircle
												className="size-4 animate-spin"
												aria-hidden="true"
											/>
										) : (
											<Upload className="size-4" aria-hidden="true" />
										)}
										{isProcessingImage
											? "Processing image..."
											: hasImage
												? "Change image"
												: "Upload image"}
									</Label>
									<p
										id="crop-image-help"
										className="text-xs leading-relaxed text-muted-foreground"
									>
										Optional. Without a photo, the crop illustration is used.
									</p>
									{selectedImage ? (
										<p
											role="status"
											className="truncate text-xs font-medium text-brand"
										>
											Selected: {selectedImage.name}
										</p>
									) : null}
									{fieldErrors.image ? (
										<p
											role="alert"
											className="flex items-start gap-1.5 text-xs font-medium text-destructive"
										>
											<CircleAlert
												className="mt-px size-3.5 shrink-0"
												aria-hidden="true"
											/>
											<span>{fieldErrors.image}</span>
										</p>
									) : null}
								</div>
							</div>
						</div>

						{formError ? (
							<div
								role="alert"
								className="flex items-start gap-2.5 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive"
							>
								<CircleAlert
									className="mt-0.5 size-4 shrink-0"
									aria-hidden="true"
								/>
								<span>{formError}</span>
							</div>
						) : null}
					</div>

					<div className="flex flex-col-reverse gap-3 border-t border-border/70 bg-muted/30 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
						<Button
							type="button"
							variant="outline"
							disabled={isSaving}
							onClick={() => onOpenChange(false)}
							className="h-11 rounded-full border-border bg-background px-6 text-sm font-semibold"
						>
							Cancel
						</Button>
						<Button
							type="submit"
							disabled={isBusy}
							aria-busy={isSaving}
							className="h-11 min-w-32 rounded-full bg-harvest px-6 text-sm font-semibold text-foreground shadow-[0_12px_24px_-14px_rgba(233,162,59,0.95)] hover:bg-[#dfa035]"
						>
							{isSaving ? (
								<>
									<LoaderCircle
										className="size-4 animate-spin"
										aria-hidden="true"
									/>
									{isEditing ? "Saving..." : "Adding..."}
								</>
							) : isEditing ? (
								"Save changes"
							) : (
								"Add crop"
							)}
						</Button>
					</div>
				</form>
			</DialogContent>
		</Dialog>
	);
}
