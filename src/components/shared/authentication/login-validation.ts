import { EMAIL_PATTERN } from "./register-validation";

export type LoginFormValues = {
	email: string;
	password: string;
};

export type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>;

export function validateLoginForm(values: LoginFormValues): LoginFormErrors {
	const errors: LoginFormErrors = {};

	const email = values.email.trim();
	if (!email) {
		errors.email = "Please enter your email address.";
	} else if (!EMAIL_PATTERN.test(email)) {
		errors.email = "Enter a valid email address.";
	}

	if (!values.password) {
		errors.password = "Please enter your password.";
	}

	return errors;
}
