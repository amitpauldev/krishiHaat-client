export type AccountType = "user" | "operator";

export type RegisterFormValues = {
	accountType: AccountType;
	name: string;
	farmName: string;
	email: string;
	phone: string;
	district: string;
	password: string;
};

export type RegisterFormErrors = Partial<
	Record<keyof RegisterFormValues, string>
>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const BD_PHONE_PATTERN = /^01[3-9]\d{8}$/;

export const PASSWORD_RULES = [
	{
		id: "length",
		label: "At least 6 characters",
		test: (password: string) => password.length >= 6,
	},
	{
		id: "uppercase",
		label: "One uppercase letter",
		test: (password: string) => /[A-Z]/.test(password),
	},
	{
		id: "lowercase",
		label: "One lowercase letter",
		test: (password: string) => /[a-z]/.test(password),
	},
] as const;

export function isPasswordValid(password: string): boolean {
	return PASSWORD_RULES.every((rule) => rule.test(password));
}

export function validateRegisterForm(
	values: RegisterFormValues,
): RegisterFormErrors {
	const errors: RegisterFormErrors = {};

	const name = values.name.trim();
	if (!name) {
		errors.name = "Please enter your full name.";
	} else if (name.length < 2) {
		errors.name = "Your name must be at least 2 characters.";
	}

	if (values.accountType === "operator" && !values.farmName.trim()) {
		errors.farmName = "Please enter your farm or group name.";
	}

	const email = values.email.trim();
	if (!email) {
		errors.email = "Please enter your email address.";
	} else if (!EMAIL_PATTERN.test(email)) {
		errors.email = "Enter a valid email address.";
	}

	const phone = values.phone.trim();
	if (!phone) {
		errors.phone = "Please enter your phone number.";
	} else if (!BD_PHONE_PATTERN.test(phone)) {
		errors.phone = "Use an 11-digit number like 01712345678.";
	}

	if (!values.district) {
		errors.district = "Choose your district.";
	}

	if (!values.password) {
		errors.password = "Please create a password.";
	} else if (!isPasswordValid(values.password)) {
		errors.password = "Your password doesn't meet all the requirements below.";
	}

	return errors;
}
