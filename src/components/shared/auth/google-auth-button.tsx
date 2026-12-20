"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/authentication/auth-client";

function GoogleIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			aria-hidden="true"
			className="size-4.5"
			focusable="false"
		>
			<path
				fill="#4285F4"
				d="M21.6 12.23c0-.68-.06-1.34-.18-1.96H12v3.71h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.28Z"
			/>
			<path
				fill="#34A853"
				d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.59A10 10 0 0 0 12 22Z"
			/>
			<path
				fill="#FBBC05"
				d="M6.41 13.9a6.01 6.01 0 0 1 0-3.8V7.51H3.07a10 10 0 0 0 0 8.98l3.34-2.59Z"
			/>
			<path
				fill="#EA4335"
				d="M12 5.98c1.47 0 2.79.51 3.82 1.5l2.87-2.87A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.93 5.51l3.34 2.59C7.2 7.74 9.4 5.98 12 5.98Z"
			/>
		</svg>
	);
}

type GoogleAuthButtonProps = {
	callbackURL: string;
	disabled?: boolean;
};

export function GoogleAuthButton({
	callbackURL,
	disabled,
}: GoogleAuthButtonProps) {
	const [pending, setPending] = useState(false);

	const handleClick = async () => {
		if (pending) return;

		setPending(true);
		try {
			const { error } = await authClient.signIn.social({
				provider: "google",
				callbackURL,
			});

			if (error) {
				toast.error("Google sign-in failed", {
					description:
						error.message ??
						"Google sign-in isn't available right now. Please try email and password.",
				});
				setPending(false);
			}
		} catch {
			toast.error("Google sign-in failed", {
				description: "Please check your connection and try again.",
			});
			setPending(false);
		}
	};

	return (
		<Button
			type="button"
			variant="outline"
			onClick={handleClick}
			disabled={disabled || pending}
			className="h-11 w-full gap-2.5 rounded-xl border-border bg-white text-sm font-semibold text-foreground shadow-[0_1px_2px_rgba(37,45,38,0.03)] hover:bg-secondary hover:text-brand focus-visible:border-brand focus-visible:ring-brand/20"
		>
			{pending ? (
				<LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
			) : (
				<GoogleIcon />
			)}
			{pending ? "Redirecting to Google..." : "Continue with Google"}
		</Button>
	);
}
