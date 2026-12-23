import { authClient } from "@/lib/authentication/auth-client";

export async function getAccessToken(): Promise<string> {
	const { data, error } = await authClient.token();

	if (error || !data?.token) {
		throw new Error(
			error?.message || "Your session has expired. Please sign in again.",
		);
	}

	return data.token;
}
