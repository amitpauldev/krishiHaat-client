export type HarvestRecommendation = {
	batchId: string;
	title: string;
	district: string;
	harvestDate: string;
	quantityKg: number;
	pricePerKg: number;
	deliveryCharge: number;
	totalAmount: number;
	detailsPath: string;
};

export type HarvestResult = {
	status: "matches" | "no_matches" | "clarify" | "other" | "faq";
	reply: string;
	recommendations: HarvestRecommendation[];
};

export const MAX_QUESTION_LENGTH = 500;

export class HarvestRequestError extends Error {
	readonly kind: "sign-in" | "rate-limit" | "unavailable" | "invalid";

	constructor(
		message: string,
		kind: "sign-in" | "rate-limit" | "unavailable" | "invalid",
	) {
		super(message);
		this.name = "HarvestRequestError";
		this.kind = kind;
	}
}

export function getHarvestAssistantUrl(
	serverUrl = process.env.NEXT_PUBLIC_SERVER_URL,
) {
	const base = serverUrl?.trim().replace(/\/+$/, "");
	if (!base) {
		throw new HarvestRequestError(
			"The Harvest Assistant is not configured yet.",
			"unavailable",
		);
	}
	return `${base.endsWith("/api") ? base : `${base}/api`}/ai/harvest-assistant`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return value !== null && typeof value === "object";
}

function isNonnegativeNumber(value: unknown): value is number {
	return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isRecommendation(value: unknown): value is HarvestRecommendation {
	if (!isRecord(value)) return false;
	return (
		typeof value.batchId === "string" &&
		/^[a-f0-9]{24}$/i.test(value.batchId) &&
		value.detailsPath === `/batches/${value.batchId}` &&
		typeof value.title === "string" &&
		typeof value.district === "string" &&
		typeof value.harvestDate === "string" &&
		Number.isFinite(Date.parse(value.harvestDate)) &&
		isNonnegativeNumber(value.quantityKg) &&
		value.quantityKg > 0 &&
		isNonnegativeNumber(value.pricePerKg) &&
		isNonnegativeNumber(value.deliveryCharge) &&
		isNonnegativeNumber(value.totalAmount)
	);
}

function isHarvestResult(value: unknown): value is HarvestResult {
	if (!isRecord(value)) return false;
	return (
		(value.status === "matches" ||
			value.status === "no_matches" ||
			value.status === "clarify" ||
			value.status === "other" ||
			value.status === "faq") &&
		typeof value.reply === "string" &&
		value.reply.trim().length > 0 &&
		Array.isArray(value.recommendations) &&
		value.recommendations.length <= 3 &&
		(value.status === "matches"
			? value.recommendations.length > 0
			: value.recommendations.length === 0) &&
		value.recommendations.every(isRecommendation)
	);
}

export type ChatTurn = { id: string; question: string; result: HarvestResult };
export const MAX_TURNS = 5;

export function restoreTurns(raw: string | null): ChatTurn[] {
	try {
		const data: unknown = JSON.parse(raw ?? "[]");
		if (!Array.isArray(data)) return [];
		const ids = new Set<string>();
		return data.slice(-MAX_TURNS).filter((item): item is ChatTurn => {
			if (!isRecord(item) || typeof item.id !== "string" || ids.has(item.id) ||
				typeof item.question !== "string" || !item.question.trim() ||
				item.question.length > MAX_QUESTION_LENGTH || !isHarvestResult(item.result)) return false;
			ids.add(item.id);
			return true;
		});
	} catch {
		return [];
	}
}

export async function requestHarvestAssistant(
	question: string,
	options: {
		turns?: ChatTurn[];
		signal?: AbortSignal;
		serverUrl?: string;
		fetcher?: typeof fetch;
	} = {},
): Promise<HarvestResult> {
	const message = question.trim();
	if (!message || message.length > MAX_QUESTION_LENGTH) {
		throw new HarvestRequestError(
			"Enter a harvest question of 1–500 characters.",
			"invalid",
		);
	}
	// if (!token) {
	// 	throw new HarvestRequestError(
	// 		"Please sign in to use the Harvest Assistant.",
	// 		"sign-in",
	// 	);
	// }
	const url = getHarvestAssistantUrl(options.serverUrl);
	const history = options.turns?.slice(-MAX_TURNS).flatMap(({ question, result }) => [
		{ role: "user", text: question },
		{ role: "assistant", text: result.reply.slice(0, 1000) },
	]);
	let response: Response;
	try {
		response = await (options.fetcher ?? fetch)(url, {
			method: "POST",
			headers: {
				// Authorization: `Bearer ${token}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ message, history }),
			signal: options.signal,
			cache: "no-store",
		});
	} catch (error) {
		if (options.signal?.aborted) throw error;
		throw new HarvestRequestError(
			"Couldn't connect to the Harvest Assistant. Please try again.",
			"unavailable",
		);
	}
	// if (response.status === 401 || response.status === 403) {
	// 	throw new HarvestRequestError(
	// 		"Please sign in again to use the Harvest Assistant.",
	// 		"sign-in",
	// 	);
	// }
	if (response.status === 429) {
		throw new HarvestRequestError(
			"Too many requests. Please wait a minute and try again.",
			"rate-limit",
		);
	}
	if (!response.ok) {
		throw new HarvestRequestError(
			"The Harvest Assistant is temporarily unavailable. Please try again.",
			"unavailable",
		);
	}
	const payload: unknown = await response.json().catch(() => null);
	if (
		!isRecord(payload) ||
		payload.success !== true ||
		!isHarvestResult(payload.data)
	) {
		throw new HarvestRequestError(
			"We couldn't read the assistant's response. Please try again.",
			"unavailable",
		);
	}
	return payload.data;
}
