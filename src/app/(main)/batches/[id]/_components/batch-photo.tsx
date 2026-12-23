import Image from "next/image";
import type { BatchStatus } from "@/features/batches";

const STATUS_STYLES: Record<BatchStatus, string> = {
	open: "border-white/80 bg-white/95 text-brand",
	dispatched: "border-sky-200 bg-sky-50 text-sky-800",
	delivered: "border-emerald-200 bg-emerald-50 text-emerald-800",
	cancelled: "border-rose-200 bg-rose-50 text-rose-700",
};

export function BatchPhoto({
	image,
	title,
	status,
	availableKg,
}: {
	image: string;
	title: string;
	status: BatchStatus;
	availableKg: number;
}) {
	return (
		<div className="relative aspect-[1.55] overflow-hidden rounded-3xl border border-[#dce4d0] bg-gradient-to-br from-[#f3e0b7] via-[#f2d89e] to-[#e7c56e] shadow-sm shadow-brand/5 sm:aspect-[1.65]">
			{image ? (
				<Image
					src={image}
					alt={title}
					fill
					unoptimized
					sizes="(max-width: 1024px) 100vw, 60vw"
					className="object-cover"
					preload
				/>
			) : null}
			<div className="pointer-events-none absolute inset-4 rounded-2xl border-2 border-dashed border-white/55" />
			<span
				className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-xs font-semibold capitalize shadow-sm ${STATUS_STYLES[status]}`}
			>
				{status}
			</span>
			{status === "open" ? (
				<span className="absolute right-4 bottom-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-brand shadow-sm">
					{availableKg} kg available
				</span>
			) : null}
		</div>
	);
}
