"use client";

import { useState } from "react";
import { Sprout } from "lucide-react";
import { cn } from "@/lib/utils";

type CropThumbnailProps = {
	src?: string | null;
	alt: string;
	className?: string;
};

export function CropThumbnail({ src, alt, className }: CropThumbnailProps) {
	const normalizedSrc = src?.trim() || null;
	const [failedSrc, setFailedSrc] = useState<string | null>(null);
	const showImage = Boolean(normalizedSrc && failedSrc !== normalizedSrc);

	return (
		<div
			className={cn(
				"relative shrink-0 overflow-hidden rounded-2xl border border-border bg-secondary",
				className,
			)}
		>
			{showImage && normalizedSrc ? (
				// Crop images can come from arbitrary admin-supplied URLs, so remote
				// host allow-listing for next/image is not practical here.
				// eslint-disable-next-line @next/next/no-img-element
				<img
					src={normalizedSrc}
					alt={alt}
					loading="lazy"
					decoding="async"
					onError={() => setFailedSrc(normalizedSrc)}
					className="size-full object-cover"
				/>
			) : (
				<div
					role="img"
					aria-label={`${alt} illustration`}
					className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_75%_20%,rgba(233,162,59,0.28),transparent_32%),linear-gradient(145deg,#f3f7e8,#dce8c8)] text-brand"
				>
					<Sprout className="size-7" aria-hidden="true" />
				</div>
			)}
		</div>
	);
}
