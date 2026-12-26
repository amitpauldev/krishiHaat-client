"use client";

import { Button } from "@/components/ui/button";

export default function AdminError({ reset }: { reset: () => void }) {
	return (
		<div
			role="alert"
			className="space-y-4 rounded-3xl border bg-card p-8 text-center"
		>
			<p>Unable to load admin data.</p>
			<Button onClick={reset}>Try again</Button>
		</div>
	);
}
