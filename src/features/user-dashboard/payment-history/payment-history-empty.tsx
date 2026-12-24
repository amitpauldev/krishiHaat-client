"use client";

import Link from "next/link";
import { ArrowRight, ReceiptText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PaymentHistoryEmpty() {
	return (
		<div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-12 text-center shadow-sm shadow-brand/5">
			<div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
				<ReceiptText className="size-7" aria-hidden="true" />
			</div>
			<h2 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-foreground">
				No payments yet
			</h2>
			<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
				Once you pre-order a harvest and complete checkout, your transactions
				will appear here.
			</p>
			<Button
				render={<Link href="/batches" />}
				nativeButton={false}
				className="mt-5 h-11 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-light"
			>
				Browse batches
				<ArrowRight className="size-4" aria-hidden="true" />
			</Button>
		</div>
	);
}
