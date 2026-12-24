"use client";

import Link from "next/link";
import { ArrowRight, Search, ShoppingBasket } from "lucide-react";
import { Button } from "@/components/ui/button";

type MyOrdersEmptyProps =
	| {
			variant: "no-orders";
	  }
	| {
			variant: "no-matches";
			onClearFilters: () => void;
	  };

export function MyOrdersEmpty(props: MyOrdersEmptyProps) {
	const isNoOrders = props.variant === "no-orders";

	return (
		<div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-12 text-center shadow-sm shadow-brand/5">
			<div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
				{isNoOrders ? (
					<ShoppingBasket className="size-7" aria-hidden="true" />
				) : (
					<Search className="size-7" aria-hidden="true" />
				)}
			</div>
			<h2 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-foreground">
				{isNoOrders ? "No orders yet" : "No matching orders"}
			</h2>
			<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
				{isNoOrders
					? "When you pre-order a harvest batch, it will appear here with its delivery progress."
					: "Try a different crop or farm name, or clear the active filters to see all orders."}
			</p>
			{isNoOrders ? (
				<Button
					render={<Link href="/batches" />}
					nativeButton={false}
					className="mt-5 h-11 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-light"
				>
					Browse batches
					<ArrowRight className="size-4" aria-hidden="true" />
				</Button>
			) : (
				<Button
					type="button"
					variant="outline"
					onClick={props.onClearFilters}
					className="mt-5 h-11 rounded-full border-border bg-card px-6 text-sm font-semibold"
				>
					Clear filters
				</Button>
			)}
		</div>
	);
}
