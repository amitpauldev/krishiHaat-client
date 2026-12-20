import imageCompression from "browser-image-compression";

export async function compressFile(rawFile: File): Promise<File> {
	// 1. Compress in the browser
	const compressedBlob = await imageCompression(rawFile, {
		maxSizeMB: 0.8, // Shrinks under Next.js's 1 MB Server Action limit
		maxWidthOrHeight: 1024, // Resizes large photos while keeping aspect ratio
		useWebWorker: true, // Prevents UI freezing during compression
		fileType: "image/webp", // Converts to WebP for smaller file sizes
		initialQuality: 0.75,
	});

	// 2. Rename the file extension to .webp before uploading
	const originalName = rawFile.name.replace(/\.[^/.]+$/, "");
	const file = new File([compressedBlob], `${originalName}.webp`, {
		type: "image/webp",
		lastModified: Date.now(),
	});

	console.log(`Original: ${(rawFile.size / 1024 / 1024).toFixed(2)} MB`);
	console.log(`Compressed: ${(file.size / 1024 / 1024).toFixed(2)} MB`);

	return file;
}
