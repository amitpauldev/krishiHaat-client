import Link from "next/link";
import {
	ArrowRight,
	CircleAlert,
	CircleCheck,
	CircleX,
	Sprout,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type PaymentResultStatus = "success" | "failed" | "cancelled";

const resultContent = {
	success: {
		icon: CircleCheck,
		iconStyle: "bg-emerald-100 text-emerald-700",
		label: "Payment complete",
		title: "Your harvest is secured.",
		description:
			"Your payment was verified and your pre-order is confirmed. You can follow its progress from your orders.",
		primaryLabel: "View my orders",
		primaryHref: "/dashboard/user/orders",
	},
	failed: {
		icon: CircleX,
		iconStyle: "bg-rose-100 text-rose-700",
		label: "Payment not completed",
		title: "We couldn’t complete that payment.",
		description:
			"Your order has not been paid. You can review it in your orders or browse batches and try again.",
		primaryLabel: "Browse batches",
		primaryHref: "/batches",
	},
	cancelled: {
		icon: CircleAlert,
		iconStyle: "bg-amber-100 text-amber-800",
		label: "Checkout cancelled",
		title: "You left checkout before paying.",
		description:
			"No successful payment was recorded. Your order is still unpaid, and you can return to your orders whenever you’re ready.",
		primaryLabel: "View my orders",
		primaryHref: "/dashboard/user/orders",
	},
} satisfies Record<
	PaymentResultStatus,
	{
		icon: typeof CircleCheck;
		iconStyle: string;
		label: string;
		title: string;
		description: string;
		primaryLabel: string;
		primaryHref: string;
	}
>;

export function PaymentResult({
	status,
	orderId,
}: {
	status: PaymentResultStatus;
	orderId?: string;
}) {
	const result = resultContent[status];
	const Icon = result.icon;
	const normalizedOrderId = orderId?.trim();

	return (
		<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f8f2] px-4 py-12">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-[#e8efdf] blur-3xl"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-[#f5ead5] blur-3xl"
			/>

			<div className="relative w-full max-w-xl">
				<Link
					href="/"
					className="mb-7 inline-flex items-center gap-2 font-heading text-lg font-semibold text-brand"
				>
					<span className="flex size-9 items-center justify-center rounded-full bg-brand text-white">
						<Sprout className="size-5" aria-hidden="true" />
					</span>
					KrishiHaat
				</Link>

				<section className="rounded-[2rem] border border-[#e2e8dd] bg-white px-6 py-9 text-center shadow-xl shadow-brand/5 sm:px-10 sm:py-12">
					<div
						className={`mx-auto flex size-20 items-center justify-center rounded-full ${result.iconStyle}`}
					>
						<Icon className="size-10" strokeWidth={1.8} aria-hidden="true" />
					</div>

					<p className="mt-6 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
						{result.label}
					</p>
					<h1 className="mt-3 font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">
						{result.title}
					</h1>
					<p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
						{result.description}
					</p>

					{status === "success" && normalizedOrderId && (
						<div className="mx-auto mt-6 max-w-sm rounded-2xl bg-[#f4f6ef] px-4 py-3 text-left">
							<p className="text-xs font-medium text-muted-foreground">
								Order reference
							</p>
							<p className="mt-1 break-all font-mono text-sm font-medium text-foreground">
								{normalizedOrderId}
							</p>
						</div>
					)}

					<div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
						<Button
							size="lg"
							className="h-11 rounded-full bg-brand px-6 text-white hover:bg-brand-light"
							nativeButton={false}
							render={<Link href={result.primaryHref} />}
						>
							{result.primaryLabel}
							<ArrowRight className="size-4" aria-hidden="true" />
						</Button>
						<Button
							variant="outline"
							size="lg"
							className="h-11 rounded-full border-[#dce4d0] px-6"
							nativeButton={false}
							render={<Link href="/" />}
						>
							Back to home
						</Button>
					</div>

					<p className="mt-7 text-xs text-muted-foreground">
						Secure checkout powered by SSLCommerz
					</p>
				</section>
			</div>
		</main>
	);
}
