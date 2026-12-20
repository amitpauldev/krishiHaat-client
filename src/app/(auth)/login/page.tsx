import type { Metadata } from "next";
import { AuthBrandPanel } from "@/components/shared/authentication/auth-brand-panel";
import { AuthPageShell } from "@/components/shared/authentication/auth-page-shell";
import { LoginForm } from "@/components/shared/authentication/login-form";

export const metadata: Metadata = {
	title: "Login",
	description:
		"Login to your KrishiHaat account to pre-order fresh harvest or manage your farm group's batches.",
};

const LoginPage = () => {
	return (
		<AuthPageShell>
			<LoginForm />
			<AuthBrandPanel />
		</AuthPageShell>
	);
};

export default LoginPage;
