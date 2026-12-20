"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NavLogo } from "@/components/layout/navbar/nav-logo";
import { authClient } from "@/lib/authentication/auth-client";
import {
	resolvePostAuthPath,
	resolveSocialCallbackURL,
} from "@/lib/authentication/redirect";
import {
	AUTH_INPUT_CLASS,
	AUTH_SUBMIT_BUTTON_CLASS,
} from "./auth-field-styles";
import { FormField } from "./form-field";
import { GoogleAuthButton } from "./google-auth-button";
import {
	type LoginFormErrors,
	type LoginFormValues,
	validateLoginForm,
} from "./login-validation";
import { PasswordInput } from "./password-input";

type LoginFormProps = {
	callbackURL?: string;
};

export function LoginForm({ callbackURL }: LoginFormProps) {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [rememberMe, setRememberMe] = useState(true);
	const [errors, setErrors] = useState<LoginFormErrors>({});
	const [submitting, setSubmitting] = useState(false);

	const clearError = (field: keyof LoginFormErrors) => {
		setErrors((previous) =>
			previous[field] ? { ...previous, [field]: undefined } : previous,
		);
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const values: LoginFormValues = { email, password };
		const nextErrors = validateLoginForm(values);
		setErrors(nextErrors);

		const firstInvalidField = (
			Object.keys(nextErrors) as (keyof LoginFormValues)[]
		).find((key) => nextErrors[key]);

		if (firstInvalidField) {
			document.getElementById(firstInvalidField)?.focus();
			return;
		}

		setSubmitting(true);
		try {
			const { data, error } = await authClient.signIn.email({
				email: email.trim(),
				password,
				rememberMe,
			});

			if (error) {
				toast.error("Login failed", {
					description:
						error.message ?? "The email or password you entered is incorrect.",
				});
				return;
			}

			router.push(resolvePostAuthPath(callbackURL, data?.user?.role));
			router.refresh();
		} catch {
			toast.error("Login failed", {
				description:
					"Something went wrong. Please check your connection and try again.",
			});
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<section className="flex flex-col justify-center rounded-3xl border border-border bg-card p-6 shadow-sm shadow-brand/5 sm:p-9 lg:p-10 xl:p-12">
			<div className="mx-auto w-full max-w-lg">
				<div className="mb-7 lg:hidden">
					<NavLogo />
				</div>

				<header>
					<h1 className="font-serif text-[2rem] leading-tight font-bold tracking-tight text-foreground sm:text-[2.4rem]">
						Welcome back
					</h1>
					<p className="mt-2.5 text-sm text-muted-foreground sm:text-[15px]">
						New to KrishiHaat?{" "}
						<Link
							href="/register"
							className="rounded-sm font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
						>
							Register
						</Link>
					</p>
				</header>

				<form
					noValidate
					onSubmit={handleSubmit}
					className="mt-8 flex flex-col gap-5"
				>
					<FormField id="email" label="Email" error={errors.email}>
						<Input
							id="email"
							name="email"
							type="email"
							inputMode="email"
							autoComplete="email"
							placeholder="you@example.com"
							maxLength={254}
							required
							value={email}
							onChange={(event) => {
								setEmail(event.target.value);
								clearError("email");
							}}
							aria-invalid={Boolean(errors.email)}
							aria-describedby={errors.email ? "email-error" : undefined}
							className={AUTH_INPUT_CLASS}
						/>
					</FormField>

					<FormField id="password" label="Password" error={errors.password}>
						<PasswordInput
							id="password"
							name="password"
							autoComplete="current-password"
							placeholder="Enter your password"
							maxLength={128}
							required
							value={password}
							onChange={(event) => {
								setPassword(event.target.value);
								clearError("password");
							}}
							aria-invalid={Boolean(errors.password)}
							aria-describedby={errors.password ? "password-error" : undefined}
							className={AUTH_INPUT_CLASS}
						/>
					</FormField>

					<div className="flex items-center gap-2.5">
						<Checkbox
							id="rememberMe"
							name="rememberMe"
							checked={rememberMe}
							onCheckedChange={(checked) => setRememberMe(checked)}
							className="size-4.5 rounded-md border-border"
						/>
						<Label
							htmlFor="rememberMe"
							className="cursor-pointer text-sm font-normal text-muted-foreground select-none"
						>
							Remember me
						</Label>
					</div>

					<Button
						type="submit"
						disabled={submitting}
						aria-busy={submitting}
						className={AUTH_SUBMIT_BUTTON_CLASS}
					>
						{submitting ? (
							<>
								<LoaderCircle
									className="size-4 animate-spin"
									aria-hidden="true"
								/>
								Logging in...
							</>
						) : (
							"Login"
						)}
					</Button>

					<div className="relative py-0.5">
						<div
							aria-hidden="true"
							className="absolute inset-0 flex items-center"
						>
							<span className="w-full border-t border-border" />
						</div>
						<div className="relative flex justify-center">
							<span className="bg-card px-3 text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
								or
							</span>
						</div>
					</div>

					<GoogleAuthButton
						callbackURL={resolveSocialCallbackURL(callbackURL)}
						disabled={submitting}
					/>
				</form>
			</div>
		</section>
	);
}
