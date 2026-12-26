"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleAlert, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { authClient } from "@/lib/authentication/auth-client";
import {
	resolvePostAuthPath,
	resolveSocialCallbackURL,
} from "@/lib/authentication/redirect";
import { cn } from "@/lib/utils";
import { AccountTypeSelector } from "./account-type-selector";
import {
	AUTH_INPUT_CLASS,
	AUTH_SELECT_TRIGGER_CLASS,
	AUTH_SUBMIT_BUTTON_CLASS,
} from "./auth-field-styles";
import { BD_DISTRICTS } from "./bd-districts";
import { FormField } from "./form-field";
import { GoogleAuthButton } from "./google-auth-button";
import { PasswordInput } from "./password-input";
import { PasswordRequirements } from "./password-requirements";
import {
	type AccountType,
	type RegisterFormErrors,
	type RegisterFormValues,
	validateRegisterForm,
} from "./register-validation";
import { Logo } from "@/components/layout/navbar/logo";

type RegisterFormProps = {
	callbackURL?: string;
	initialAccountType?: AccountType;
};

export function RegisterForm({
	callbackURL,
	initialAccountType = "user",
}: RegisterFormProps) {
	const router = useRouter();
	const [accountType, setAccountType] = useState<AccountType>(initialAccountType);
	const [name, setName] = useState("");
	const [farmName, setFarmName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [district, setDistrict] = useState("");
	const [password, setPassword] = useState("");
	const [errors, setErrors] = useState<RegisterFormErrors>({});
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [submitting, setSubmitting] = useState(false);

	const clearError = (field: keyof RegisterFormErrors) => {
		setErrors((previous) =>
			previous[field] ? { ...previous, [field]: undefined } : previous,
		);
	};

	const handleAccountTypeChange = (nextType: AccountType) => {
		setAccountType(nextType);
		setErrors((previous) => ({ ...previous, farmName: undefined }));
	};

	const handlePhoneChange = (event: ChangeEvent<HTMLInputElement>) => {
		setPhone(event.target.value.replace(/\D/g, "").slice(0, 11));
		clearError("phone");
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setSubmitError(null);

		const values: RegisterFormValues = {
			accountType,
			name,
			farmName,
			email,
			phone,
			district,
			password,
		};

		const nextErrors = validateRegisterForm(values);
		setErrors(nextErrors);

		const firstInvalidField = (
			Object.keys(nextErrors) as (keyof RegisterFormValues)[]
		).find((key) => nextErrors[key]);

		if (firstInvalidField) {
			if (firstInvalidField !== "accountType") {
				document.getElementById(firstInvalidField)?.focus();
			}
			return;
		}

		setSubmitting(true);
		try {
			const { error } = await authClient.signUp.email({
				name: name.trim(),
				email: email.trim(),
				password,
				phone: phone.trim(),
				district,
				accountType,
				...(accountType === "operator" ? { farmName: farmName.trim() } : {}),
			});

			if (error) {
				setSubmitError(
					error.message ??
						"We couldn't create your account. Please check your details and try again.",
				);
				return;
			}

			router.push(resolvePostAuthPath(callbackURL, accountType));
			router.refresh();
		} catch {
			setSubmitError(
				"Something went wrong. Please check your connection and try again.",
			);
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<section className="flex flex-col justify-center rounded-3xl border border-border bg-card p-6 shadow-sm shadow-brand/5 sm:p-9 lg:p-10 xl:p-12">
			<div className="mx-auto w-full max-w-xl">
				<div className="mb-7 lg:hidden">
					<Logo />
				</div>

				<header>
					<h1 className="font-serif text-[2rem] leading-tight font-bold tracking-tight text-foreground sm:text-[2.4rem]">
						Create your account
					</h1>
					<p className="mt-2.5 text-sm text-muted-foreground sm:text-[15px]">
						Already registered?{" "}
						<Link
							href="/login"
							className="rounded-sm font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
						>
							Login
						</Link>
					</p>
				</header>

				<form
					noValidate
					onSubmit={handleSubmit}
					className="mt-8 flex flex-col gap-5"
				>
					<div className="flex flex-col gap-2.5">
						<p
							id="account-type-label"
							className="text-sm leading-none font-semibold text-foreground"
						>
							Account type
						</p>
						<AccountTypeSelector
							value={accountType}
							onValueChange={handleAccountTypeChange}
						/>
					</div>

					<FormField id="name" label="Full name" error={errors.name}>
						<Input
							id="name"
							name="name"
							type="text"
							autoComplete="name"
							placeholder="e.g. Ayesha Rahman"
							maxLength={80}
							required
							value={name}
							onChange={(event) => {
								setName(event.target.value);
								clearError("name");
							}}
							aria-invalid={Boolean(errors.name)}
							aria-describedby={errors.name ? "name-error" : undefined}
							className={AUTH_INPUT_CLASS}
						/>
					</FormField>

					{accountType === "operator" ? (
						<FormField
							id="farmName"
							label="Farm / group name"
							error={errors.farmName}
						>
							<Input
								id="farmName"
								name="farmName"
								type="text"
								autoComplete="organization"
								placeholder="e.g. Barind Mango Growers"
								maxLength={100}
								required
								value={farmName}
								onChange={(event) => {
									setFarmName(event.target.value);
									clearError("farmName");
								}}
								aria-invalid={Boolean(errors.farmName)}
								aria-describedby={
									errors.farmName ? "farmName-error" : undefined
								}
								className={AUTH_INPUT_CLASS}
							/>
						</FormField>
					) : null}

					<div className="grid gap-5 sm:grid-cols-2">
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

						<FormField id="phone" label="Phone" error={errors.phone}>
							<Input
								id="phone"
								name="phone"
								type="tel"
								inputMode="numeric"
								autoComplete="tel"
								placeholder="01XXXXXXXXX"
								maxLength={11}
								required
								value={phone}
								onChange={handlePhoneChange}
								aria-invalid={Boolean(errors.phone)}
								aria-describedby={errors.phone ? "phone-error" : undefined}
								className={AUTH_INPUT_CLASS}
							/>
						</FormField>
					</div>

					<FormField id="district" label="District" error={errors.district}>
						<Select
							value={district || null}
							onValueChange={(value) => {
								setDistrict(value ?? "");
								clearError("district");
							}}
						>
							<SelectTrigger
								id="district"
								aria-invalid={Boolean(errors.district)}
								aria-describedby={
									errors.district ? "district-error" : undefined
								}
								className={cn(
									AUTH_SELECT_TRIGGER_CLASS,
									!district && "text-muted-foreground",
								)}
							>
								<SelectValue placeholder="Choose a district" />
							</SelectTrigger>
							<SelectContent className="max-h-72 rounded-xl">
								{BD_DISTRICTS.map((item) => (
									<SelectItem
										key={item}
										value={item}
										className="rounded-lg py-2 pl-3"
									>
										{item}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormField>

					<FormField id="password" label="Password" error={errors.password}>
						<PasswordInput
							id="password"
							name="password"
							autoComplete="new-password"
							placeholder="Create a password"
							maxLength={128}
							required
							value={password}
							onChange={(event) => {
								setPassword(event.target.value);
								clearError("password");
							}}
							aria-invalid={Boolean(errors.password)}
							aria-describedby={`password-requirements${
								errors.password ? " password-error" : ""
							}`}
							className={AUTH_INPUT_CLASS}
						/>
						<PasswordRequirements
							id="password-requirements"
							password={password}
						/>
					</FormField>

					{submitError ? (
						<div
							role="alert"
							className="flex items-start gap-2.5 rounded-2xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive"
						>
							<CircleAlert
								className="mt-0.5 size-4 shrink-0"
								aria-hidden="true"
							/>
							<span>{submitError}</span>
						</div>
					) : null}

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
								Creating account...
							</>
						) : (
							"Create account"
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
