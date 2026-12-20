import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";

type AuthPageShellProps = {
	children: ReactNode;
};

export function AuthPageShell({ children }: AuthPageShellProps) {
	return (
		<div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-32 -left-24 -z-10 size-96 rounded-full bg-fresh/15 blur-3xl"
			/>
			<div className="mx-auto grid w-full max-w-7xl flex-1 items-stretch gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-8 lg:py-8">
				{children}
			</div>
			<Toaster position="top-center" richColors closeButton />
		</div>
	);
}
