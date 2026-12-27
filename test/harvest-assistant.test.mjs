import assert from "node:assert/strict";
import test from "node:test";
import {
	restoreTurns,
	getHarvestAssistantUrl,
	requestHarvestAssistant,
	HarvestRequestError,
} from "../src/features/harvest-assistant/harvest-assistant-api.ts";

const serverUrl = "https://example.test/api/";
const batchId = "507f1f77bcf86cd799439011";
const recommendation = {
	batchId,
	title: "Rice",
	district: "Jashore",
	harvestDate: "2027-01-10T00:00:00.000Z",
	quantityKg: 5,
	pricePerKg: 100,
	deliveryCharge: 50,
	totalAmount: 550,
	detailsPath: `/batches/${batchId}`,
};
const result = { status: "matches", reply: "I found one batch.", recommendations: [recommendation] };
const ok = (data) => Response.json({ success: true, data });

test("normalizes server URL with or without /api", () => {
	for (const base of ["https://example.test", "https://example.test/", " https://example.test/api/ "]) {
		assert.equal(getHarvestAssistantUrl(base), "https://example.test/api/ai/harvest-assistant");
	}
	assert.throws(() => getHarvestAssistantUrl(""), HarvestRequestError);
});

test("POSTs trimmed Bangla input without credentials and returns the server quote unchanged", async () => {
	const controller = new AbortController();
	const returned = await requestHarvestAssistant("  ৫ কেজি চাল  ", {
		serverUrl,
		signal: controller.signal,
		fetcher: async (url, init) => {
			assert.equal(url, "https://example.test/api/ai/harvest-assistant");
			assert.equal(init.method, "POST");
			assert.equal(init.headers.Authorization, undefined);
			assert.equal(init.headers["Content-Type"], "application/json");
			assert.deepEqual(JSON.parse(init.body), { message: "৫ কেজি চাল" });
			assert.equal(init.signal, controller.signal);
			return ok(result);
		},
	});
	assert.deepEqual(returned, result);
});

for (const status of ["no_matches", "clarify", "other", "faq"]) {
	test(`accepts ${status} without inventing recommendations`, async () => {
		const data = { status, reply: "Try another question.", recommendations: [] };
		assert.deepEqual(await requestHarvestAssistant("rice", { serverUrl, fetcher: async () => ok(data) }), data);
	});
}

for (const [code, kind] of [[401, "unavailable"], [403, "unavailable"], [429, "rate-limit"], [503, "unavailable"], [500, "unavailable"]]) {
	test(`maps HTTP ${code} to ${kind}`, async () => {
		await assert.rejects(requestHarvestAssistant("rice", { serverUrl, fetcher: async () => new Response(null, { status: code }) }), { kind });
	});
}
test("blocks invalid inputs before contacting server", async () => {
	const fetcher = async () => assert.fail("must not fetch");
	for (const message of ["   ", "x".repeat(501)]) {
		await assert.rejects(requestHarvestAssistant(message, { serverUrl, fetcher }), { kind: "invalid" });
	}
});
test("rejects malformed data and unsafe links", async () => {
	for (const data of [null, { ...result, recommendations: [] }, { ...result, recommendations: [{ ...recommendation, detailsPath: "https://evil.test" }] }]) {
		await assert.rejects(requestHarvestAssistant("rice", { serverUrl, fetcher: async () => ok(data) }), { kind: "unavailable" });
	}
});
test("handles network failures", async () => {
	await assert.rejects(requestHarvestAssistant("rice", { serverUrl, fetcher: async () => { throw new TypeError("Failed to fetch"); } }), { kind: "unavailable" });
});

test("restores five complete turns and sends only chronological text", async () => {
	const turns = Array.from({ length: 6 }, (_, i) => ({ id: String(i), question: "rice " + i, result }));
	const saved = restoreTurns(JSON.stringify(turns));
	assert.deepEqual(saved, turns.slice(1));
	assert.deepEqual(restoreTurns("{"), []);
	assert.deepEqual(restoreTurns('[{"id":"1","question":"x","result":{}}]'), []);
	let body;
	await requestHarvestAssistant("under 500", { serverUrl, turns, fetcher: async (_, init) => {
		body = JSON.parse(init.body);
		return ok(result);
	}});
	assert.deepEqual(body, { message: "under 500", history: saved.flatMap(turn => [
		{ role: "user", text: turn.question }, { role: "assistant", text: result.reply },
	]) });
});
