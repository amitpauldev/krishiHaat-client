import type { Metadata } from "next";
import { AuthBrandPanel } from "@/components/shared/authentication/auth-brand-panel";
import { AuthPageShell } from "@/components/shared/authentication/auth-page-shell";
import { RegisterForm } from "@/components/shared/authentication/register-form";

export const metadata: Metadata = {
	title: "Create your account",
	description:
		"Register on KrishiHaat as a buyer or a farmer group and start trading fresh harvest from the field to the city.",
};

const RegisterPage = () => {
	return (
		<AuthPageShell>
			<RegisterForm />
			<AuthBrandPanel />
		</AuthPageShell>
	);
};

export default RegisterPage;
