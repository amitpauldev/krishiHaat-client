"use server";

import { ID } from "node-appwrite";
import { createAdminStorage } from "./appwrite";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

export async function uploadToAppwrite(
	formData: FormData,
): Promise<{ url: string }> {
	const file = formData.get("file");
	if (!(file instanceof File) || file.size === 0) {
		throw new Error("Choose an image to upload.");
	}
	if (!file.type.startsWith("image/")) {
		throw new Error("The selected file must be an image.");
	}
	if (file.size > MAX_IMAGE_SIZE) {
		throw new Error("Profile photos must be 10 MB or smaller.");
	}

	const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
	const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
	const bucketId = process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID;
	if (!endpoint || !projectId || !bucketId || !process.env.APPWRITE_API_KEY) {
		throw new Error("Appwrite storage is not configured.");
	}

	const storage = createAdminStorage();
	const uploadedFile = await storage.createFile(bucketId, ID.unique(), file);
	const imageUrl = `${endpoint}/storage/buckets/${bucketId}/files/${uploadedFile.$id}/view?project=${projectId}`;

	return { url: imageUrl };
}
