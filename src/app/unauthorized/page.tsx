import { headers } from "next/headers";
import Link from "next/link";
import { ArrowRight, House, LockKeyhole, Shield } from "lucide-react";
import { NavLogo } from "@/components/layout/navbar/nav-logo";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/authentication/auth";
import { dashboardPathForRole } from "@/lib/authentication/roles";

export const metadata = {
	title: "Access denied",
	robots: { index: false },
};

export default async function UnauthorizedPage() {
	const session = await auth.api.getSession({ headers: await headers() });
	const destination = session
		? dashboardPathForRole(session.user.role)
		: "/login";

	return (
		<main className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-background px-4 py-10">
			<div
				aria-hidden="true"
				className="absolute -top-48 -left-40 -z-10 size-[34rem] rounded-full bg-brand/10 blur-3xl"
			/>
			<div
				aria-hidden="true"
				className="absolute -right-48 -bottom-56 -z-10 size-[34rem] rounded-full bg-harvest/10 blur-3xl"
			/>
			<section className="flex w-full max-w-lg flex-col items-center rounded-[2rem] border bg-card px-6 py-9 text-center shadow-xl shadow-brand/5 sm:px-12 sm:py-12">
				<NavLogo />
				<div
					aria-hidden="true"
					className="relative mt-9 grid size-24 place-items-center rounded-full bg-secondary ring-8 ring-secondary/40"
				>
					<Shield className="size-16 fill-brand text-brand" strokeWidth={1.5} />
					<LockKeyhole className="absolute size-6 text-harvest" />
				</div>
				<p className="mt-6 font-heading text-7xl font-semibold tracking-tight text-brand">
					403
				</p>
				<h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight">
					Access denied
				</h1>
				<p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
					{session
						? "Your account doesn’t have permission to view this page."
						: "Sign in with an account that has access to this page."}
				</p>
				<div className="mt-7 flex w-full flex-col justify-center gap-3 sm:flex-row">
					<Button
						render={<Link href={destination} />}
						nativeButton={false}
						className="h-11 rounded-full bg-brand px-5 text-white hover:bg-brand-light"
					>
						{session ? "Go to dashboard" : "Sign in"} <ArrowRight />
					</Button>
					<Button
						render={<Link href="/" />}
						nativeButton={false}
						variant="outline"
						className="h-11 rounded-full px-5"
					>
						<House /> Back to home
					</Button>
				</div>
				<p className="mt-7 w-full border-t pt-5 text-sm text-muted-foreground">
					Need access? Contact an administrator.
				</p>
			</section>
		</main>
	);
}
