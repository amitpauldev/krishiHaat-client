"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function OrdersError({ retry }: { retry: () => void }) {
	return (
		<div className="rounded-3xl border bg-card p-8 text-center">
			<h2 className="mb-4 font-heading text-2xl">Couldn’t load batch orders</h2>
			<Button onClick={retry}>Try again</Button>
			<Link className="ml-4 text-sm text-brand underline" href="/dashboard/operator/my-batches">My batches</Link>
		</div>
	);
}
