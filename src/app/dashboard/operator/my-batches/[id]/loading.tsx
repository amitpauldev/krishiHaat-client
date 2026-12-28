import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
	return (
		<div role="status" className="space-y-6">
			<span className="sr-only">Loading batch orders</span>
			<Skeleton className="h-24 w-2/3" />
			<Skeleton className="h-48 rounded-3xl" />
			<Skeleton className="h-80 rounded-3xl" />
		</div>
	);
}
