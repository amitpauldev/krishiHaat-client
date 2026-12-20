"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { ImagePlus, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { FormField } from "@/components/shared/auth/form-field";
import { AUTH_SELECT_TRIGGER_CLASS } from "@/components/shared/auth/auth-field-styles";
import { BD_DISTRICTS } from "@/components/shared/auth/bd-districts";
import { authClient } from "@/lib/authentication/auth-client";
import { uploadToAppwrite } from "@/lib/appwrite/action";
import {
	normalizeRole,
	ROLE_BADGE_STYLES,
	ROLE_LABELS,
} from "@/lib/authentication/roles";
import { cn } from "@/lib/utils";
import { compressFile } from "@/lib/appwrite/compressFile";

type ProfileUser = {
	id: string;
	name: string;
	email: string;
	image?: string | null;
	role?: string;
	phone?: string;
	district?: string;
	address?: string;
	farmName?: string;
};

const PROFILE_INPUT_CLASS =
	"h-12 rounded-xl border-border bg-background px-4 text-base shadow-none placeholder:text-muted-foreground/60 focus-visible:border-brand focus-visible:ring-brand/20 md:text-sm";
const MAX_PROFILE_PHOTO_SIZE = 10 * 1024 * 1024;

export default function ProfilePage() {
	const { data: session, isPending } = authClient.useSession();
	const user = session?.user as ProfileUser | undefined;

	if (isPending || !user) {
		return (
			<div className="flex min-h-72 items-center justify-center">
				<LoaderCircle
					className="size-6 animate-spin text-brand"
					aria-hidden="true"
				/>
				<span className="sr-only">Loading profile...</span>
			</div>
		);
	}

	return <ProfileForm key={user.id} user={user} />;
}

function ProfileForm({ user }: { user: ProfileUser }) {
	const role = normalizeRole(user.role);
	const [name, setName] = useState(user.name);
	const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
	const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
	const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
	const [savedImageUrl, setSavedImageUrl] = useState(user.image ?? "");
	const [phone, setPhone] = useState(user.phone ?? "");
	const [district, setDistrict] = useState(user.district ?? "");
	const [address, setAddress] = useState(user.address ?? "");
	const [farmName, setFarmName] = useState(user.farmName ?? "");
	const [isSaving, setIsSaving] = useState(false);
	const photoUrl = photoPreviewUrl ?? (savedImageUrl || undefined);

	useEffect(() => {
		if (!photoPreviewUrl) return;
		return () => URL.revokeObjectURL(photoPreviewUrl);
	}, [photoPreviewUrl]);

	const handlePhotoChange = async (event: ChangeEvent<HTMLInputElement>) => {
		const rawFile = event.target.files?.[0];
		if (!rawFile) return;
		if (!rawFile.type.startsWith("image/")) {
			toast.error("Choose an image file.");
			event.target.value = "";
			return;
		}
		if (rawFile.size > MAX_PROFILE_PHOTO_SIZE) {
			toast.error("Profile photos must be 10 MB or smaller.");
			event.target.value = "";
			return;
		}

		const file = await compressFile(rawFile);
		// console.log(`Original: ${(rawFile.size / 1024 / 1024).toFixed(2)} MB`);
		// console.log(`Compressed: ${(file.size / 1024 / 1024).toFixed(2)} MB`);

		setPhotoPreviewUrl(URL.createObjectURL(file));
		setSelectedPhoto(file);
		setUploadedPhotoUrl(null);
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (!name.trim()) {
			toast.error("Full name is required.");
			return;
		}
		if (role === "operator" && !farmName.trim()) {
			toast.error("Farm or group name is required.");
			return;
		}

		setIsSaving(true);
		try {
			let uploadedImageUrl = uploadedPhotoUrl ?? undefined;
			if (selectedPhoto && !uploadedImageUrl) {
				const formData = new FormData();
				formData.set("file", selectedPhoto);
				const uploadResult = await uploadToAppwrite(formData);
				uploadedImageUrl = uploadResult.url;
				setUploadedPhotoUrl(uploadedImageUrl);
			}
			// console.log("image url", uploadedImageUrl);

			const { error } = await authClient.updateUser({
				name: name.trim(),
				...(uploadedImageUrl ? { image: uploadedImageUrl } : {}),
				phone: phone.trim(),
				district,
				address: address.trim(),
				...(role === "operator" ? { farmName: farmName.trim() } : {}),
			});

			if (error) {
				toast.error("Unable to save profile", {
					description:
						error.message ?? "Please check your details and try again.",
				});
				return;
			}

			if (uploadedImageUrl) {
				setSavedImageUrl(uploadedImageUrl);
				setPhotoPreviewUrl(null);
				setSelectedPhoto(null);
				setUploadedPhotoUrl(null);
			}
			toast.success("Profile updated successfully.");
		} catch (error) {
			toast.error("Unable to save profile", {
				description:
					error instanceof Error
						? error.message
						: "Please check your connection and try again.",
			});
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<section className="overflow-hidden max-w-4xl rounded-3xl border border-border bg-card shadow-sm shadow-brand/5">
			<header className="border-b border-border/70 px-5 py-6 sm:px-8 sm:py-7">
				<p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">
					Account settings
				</p>
				<h1 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
					Your profile
				</h1>
				<p className="mt-2 text-sm text-muted-foreground">
					Keep your contact and account details up to date.
				</p>
			</header>

			<form onSubmit={handleSubmit} className="space-y-7 p-5 sm:p-8">
				<div className="flex flex-col gap-4 border-b border-border/70 pb-7 sm:flex-row sm:items-center">
					<Avatar className="size-24 border border-border bg-muted ring-4 ring-brand/5">
						{photoUrl ? (
							<AvatarImage
								src={photoUrl}
								alt={name.trim() || "Profile photo"}
							/>
						) : null}
						<AvatarFallback className="bg-brand/5 text-center text-xs leading-5 text-muted-foreground">
							No image
							<br />
							yet
						</AvatarFallback>
					</Avatar>
					<div className="min-w-0 flex-1 space-y-2">
						<Input
							id="profilePhoto"
							name="profilePhoto"
							type="file"
							accept="image/*"
							aria-describedby="photo-help"
							className="hidden peer"
							disabled={isSaving}
							onChange={handlePhotoChange}
						/>
						<Label
							htmlFor="profilePhoto"
							className={cn(
								"inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-brand/70 bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-brand/5 peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
								isSaving && "pointer-events-none opacity-50",
							)}
						>
							<ImagePlus className="size-4" aria-hidden="true" />
							{selectedPhoto ? "Choose another photo" : "Upload photo"}
						</Label>
						<p id="photo-help" className="text-xs text-muted-foreground">
							Choose a photo up to 10 MB. It will upload to Appwrite when you
							save your profile.
						</p>
						{selectedPhoto ? (
							<p
								role="status"
								className="truncate text-xs font-medium text-brand"
							>
								Selected: {selectedPhoto.name}
							</p>
						) : null}
					</div>
				</div>

				<div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
					<FormField id="name" label="Full name">
						<Input
							id="name"
							name="name"
							autoComplete="name"
							maxLength={80}
							required
							value={name}
							onChange={(event) => setName(event.target.value)}
							className={PROFILE_INPUT_CLASS}
						/>
					</FormField>

					<FormField id="phone" label="Phone">
						<Input
							id="phone"
							name="phone"
							type="tel"
							autoComplete="tel"
							value={phone}
							onChange={(event) => setPhone(event.target.value)}
							className={PROFILE_INPUT_CLASS}
						/>
					</FormField>

					<FormField id="email" label="Email">
						<Input
							id="email"
							name="email"
							type="email"
							autoComplete="email"
							value={user.email}
							readOnly
							className={cn(
								PROFILE_INPUT_CLASS,
								"bg-muted/60 text-muted-foreground",
							)}
						/>
					</FormField>

					<div className="flex flex-col gap-2">
						<p className="text-sm leading-none font-semibold text-foreground">
							Role
						</p>
						<div className="flex h-12 items-center">
							<span
								className={cn(
									"rounded-full px-3 py-1 text-xs font-bold",
									ROLE_BADGE_STYLES[role],
								)}
							>
								{ROLE_LABELS[role]}
							</span>
						</div>
					</div>

					{role === "operator" ? (
						<FormField id="farmName" label="Farm / group name">
							<Input
								id="farmName"
								name="farmName"
								autoComplete="organization"
								maxLength={100}
								required
								value={farmName}
								onChange={(event) => setFarmName(event.target.value)}
								className={PROFILE_INPUT_CLASS}
							/>
						</FormField>
					) : null}

					<FormField id="district" label="District">
						<Select
							value={district || null}
							onValueChange={(value) => setDistrict(value ?? "")}
						>
							<SelectTrigger
								id="district"
								className={cn(AUTH_SELECT_TRIGGER_CLASS, "h-12 bg-background")}
							>
								<SelectValue placeholder="Choose a district" />
							</SelectTrigger>
							<SelectContent className="max-h-72 rounded-xl">
								{BD_DISTRICTS.map((item) => (
									<SelectItem
										key={item}
										value={item}
										className="rounded-lg py-2 pl-3"
									>
										{item}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormField>

					<FormField
						id="address"
						label={
							user.role === "operator"
								? "Farm / group address"
								: "Delivery address"
						}
						className="sm:col-span-2"
					>
						<Input
							id="address"
							name="address"
							autoComplete="street-address"
							value={address}
							onChange={(event) => setAddress(event.target.value)}
							className={PROFILE_INPUT_CLASS}
						/>
					</FormField>
				</div>

				<div className="flex justify-end border-t border-border/70 pt-6">
					<Button
						type="submit"
						disabled={isSaving}
						aria-busy={isSaving}
						className="h-12 min-w-36 rounded-full bg-harvest px-6 text-[15px] font-semibold text-foreground shadow-[0_12px_24px_-14px_rgba(233,162,59,0.95)] hover:bg-[#dfa035]"
					>
						{isSaving ? (
							<>
								<LoaderCircle
									className="size-4 animate-spin"
									aria-hidden="true"
								/>
								Saving...
							</>
						) : (
							"Save profile"
						)}
					</Button>
				</div>
			</form>
		</section>
	);
}
