import { cn } from "@/lib/utils";

type CropStatusBadgeProps = {
	isActive: boolean;
};

export function CropStatusBadge({ isActive }: CropStatusBadgeProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
				isActive
					? "bg-secondary text-brand"
					: "bg-muted text-muted-foreground",
			)}
		>
			<span
				aria-hidden="true"
				className={cn(
					"size-1.5 rounded-full",
					isActive ? "bg-brand-light" : "bg-muted-foreground/60",
				)}
			/>
			{isActive ? "Active" : "Inactive"}
		</span>
	);
}
