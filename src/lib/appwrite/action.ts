"use server";

import { ID } from "node-appwrite";
import { createAdminStorage } from "./appwrite";

export async function uploadToAppwrite(file: File): Promise<{ url: string }> {
	if (!file || file.size === 0) throw new Error("No file provided");

	const storage = createAdminStorage();
	const bucketId = process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID!;

	// 1. Upload the File directly to Appwrite Storage
	const uploadedFile = await storage.createFile(bucketId, ID.unique(), file);

	// 2. Construct the public view URL
	const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
	const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
	const imageUrl = `${endpoint}/storage/buckets/${bucketId}/files/${uploadedFile.$id}/view?project=${projectId}`;

	return { url: imageUrl };
}
