import type { Metadata } from "next";
import { AuthBrandPanel } from "@/components/shared/auth/auth-brand-panel";
import { AuthPageShell } from "@/components/shared/auth/auth-page-shell";
import { RegisterForm } from "@/components/shared/auth/register-form";

export const metadata: Metadata = {
	title: "Create your account",
	description:
		"Register on KrishiHaat as a buyer or a farmer group and start trading fresh harvest from the field to the city.",
};

function getSearchParam(
	value: string | string[] | undefined,
): string | undefined {
	return Array.isArray(value) ? value[0] : value;
}

const RegisterPage = async ({ searchParams }: PageProps<"/register">) => {
	const params = await searchParams;
	const callbackURL = getSearchParam(params.callbackURL);
	const initialAccountType =
		getSearchParam(params.accountType) === "operator" ? "operator" : "user";

	return (
		<AuthPageShell>
			<RegisterForm
				callbackURL={callbackURL}
				initialAccountType={initialAccountType}
			/>
			<AuthBrandPanel />
		</AuthPageShell>
	);
};

export default RegisterPage;
