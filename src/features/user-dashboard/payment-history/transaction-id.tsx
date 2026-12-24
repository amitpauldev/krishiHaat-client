"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TransactionId({
	value,
	wrap = false,
	className,
}: {
	value: string;
	wrap?: boolean;
	className?: string;
}) {
	const handleCopy = async () => {
		if (!value) return;

		try {
			await navigator.clipboard.writeText(value);
			toast.success("Transaction ID copied.");
		} catch {
			toast.error("Unable to copy transaction ID.");
		}
	};

	return (
		<div className={cn("flex min-w-0 items-center gap-1.5", className)}>
			<span
				className={cn(
					"font-mono text-xs text-muted-foreground",
					wrap ? "break-all" : "truncate",
				)}
				title={value}
			>
				{value || "—"}
			</span>
			{value ? (
				<Button
					type="button"
					variant="ghost"
					size="icon-xs"
					aria-label="Copy transaction ID"
					onClick={() => void handleCopy()}
					className="shrink-0 rounded-full text-muted-foreground hover:bg-secondary hover:text-brand"
				>
					<Copy className="size-3" aria-hidden="true" />
				</Button>
			) : null}
		</div>
	);
}
