import { Check } from "lucide-react";
import type { OrderStatus } from "@/features/orders";
import { cn } from "@/lib/utils";
import { getOrderStatusLabel } from "./order-utils";

const STEPS = [1, 2, 3] as const;

const TERMINAL_STYLES: Partial<Record<OrderStatus, string>> = {
	failed: "border-slate-200 bg-slate-100 text-slate-600",
	cancelled: "border-rose-200 bg-rose-50 text-rose-700",
};

function getProgressStage(status: OrderStatus) {
	switch (status) {
		case "pending":
		case "confirmed":
			return 1;
		case "dispatched":
			return 2;
		case "delivered":
			return 3;
		default:
			return null;
	}
}

export function OrderProgress({ status }: { status: OrderStatus }) {
	const stage = getProgressStage(status);

	if (stage === null) {
		return (
			<span
				className={cn(
					"inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] leading-none font-semibold whitespace-nowrap",
					TERMINAL_STYLES[status] ??
						"border-border bg-muted text-muted-foreground",
				)}
			>
				{getOrderStatusLabel(status)}
			</span>
		);
	}

	const isDelivered = status === "delivered";
	const isPending = status === "pending";

	return (
		<div
			className="flex items-center gap-2"
			aria-label={`Order progress: ${getOrderStatusLabel(status)}`}
		>
			<ol className="flex items-center" aria-hidden="true">
				{STEPS.map((step) => {
					const isComplete = isDelivered || step < stage;
					const isCurrent = !isDelivered && step === stage;
					const isReached = isComplete || isCurrent;
					const isLineActive = isDelivered || stage > step;

					return (
						<li key={step} className="flex items-center">
							<span
								className={cn(
									"flex size-6 items-center justify-center rounded-full border text-[11px] font-bold tabular-nums transition-colors",
									isReached
										? isPending
											? "border-amber-500 bg-amber-500 text-white"
											: "border-brand bg-brand text-white"
										: "border-border bg-card text-muted-foreground/70",
								)}
							>
								{isComplete ? (
									<Check className="size-3.5" strokeWidth={3} />
								) : (
									step
								)}
							</span>
							{step < STEPS.length ? (
								<span
									className={cn(
										"mx-1 h-px w-4",
										isLineActive ? "bg-brand" : "bg-border",
									)}
								/>
							) : null}
						</li>
					);
				})}
			</ol>
			<span
				className={cn(
					"text-xs font-semibold whitespace-nowrap",
					isPending ? "text-amber-700" : "text-foreground",
				)}
			>
				{getOrderStatusLabel(status)}
			</span>
		</div>
	);
}
