const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL ?? "")
	.trim()
	.replace(/\/+$/, "");
const apiBaseUrl = baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;

export const CROPS_API_URL = `${apiBaseUrl}/crops`;
