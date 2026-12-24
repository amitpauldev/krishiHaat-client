import Image from "next/image";
import { Package } from "lucide-react";
import type { Order } from "@/features/orders";
import { cn } from "@/lib/utils";

export function OrderThumbnail({
	order,
	className,
}: {
	order: Order;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary/70",
				className,
			)}
		>
			{order.image ? (
				<Image
					src={order.image}
					alt={order.batchTitle || order.cropName || "Ordered produce"}
					width={80}
					height={80}
					unoptimized
					className="size-full object-cover"
				/>
			) : (
				<Package className="size-5 text-brand" aria-hidden="true" />
			)}
		</div>
	);
}
