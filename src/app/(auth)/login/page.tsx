import type { Metadata } from "next";
import { AuthBrandPanel } from "@/components/shared/auth/auth-brand-panel";
import { AuthPageShell } from "@/components/shared/auth/auth-page-shell";
import { LoginForm } from "@/components/shared/auth/login-form";

export const metadata: Metadata = {
	title: "Login",
	description:
		"Login to your KrishiHaat account to pre-order fresh harvest or manage your farm group's batches.",
};

function getSearchParam(
	value: string | string[] | undefined,
): string | undefined {
	return Array.isArray(value) ? value[0] : value;
}

const LoginPage = async ({ searchParams }: PageProps<"/login">) => {
	const params = await searchParams;
	const callbackURL = getSearchParam(params.callbackURL);

	return (
		<AuthPageShell>
			<LoginForm callbackURL={callbackURL} />
			<AuthBrandPanel />
		</AuthPageShell>
	);
};

export default LoginPage;
