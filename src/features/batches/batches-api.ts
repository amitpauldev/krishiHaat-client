const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL ?? "")
	.trim()
	.replace(/\/+$/, "");
const apiBaseUrl = baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;

export const BATCHES_API_URL = `${apiBaseUrl}/batches`;
export const OPERATOR_STATS_API_URL = `${apiBaseUrl}/operator/stats`;
