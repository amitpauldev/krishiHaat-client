import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import { registerHooks } from "node:module";
import test from "node:test";

globalThis.AsyncLocalStorage ??= AsyncLocalStorage;

// Node's type stripper does not resolve Next.js extensionless imports or TS aliases.
registerHooks({
	resolve(specifier, context, nextResolve) {
		if (specifier === "next/server") return nextResolve("next/server.js", context);
		if (specifier.startsWith("@/")) {
			return nextResolve(new URL(`../src/${specifier.slice(2)}.ts`, import.meta.url).href, context);
		}
		return nextResolve(specifier, context);
	},
});
const { NextRequest } = await import("next/server");
const { unstable_doesMiddlewareMatch } = await import("next/experimental/testing/server.js");
const { proxy, config } = await import("../src/proxy.ts");

const base = "https://market.example.test";
const authBase = "https://trusted-auth.example.test";
process.env.BETTER_AUTH_URL = authBase;
const cookie = "__Secure-better-auth.session_token=fake";
const req = (path, signedIn = true) => new NextRequest(base + path, {
	headers: signedIn ? { cookie, authorization: "Bearer do-not-forward" } : {},
});
const session = (role) => ({
	user: { id: "user-id", role },
	session: { userId: "user-id" },
});
const stub = (t, response) => t.mock.method(globalThis, "fetch", async (url, init) => {
	assert.equal(url.href, authBase + "/api/auth/get-session");
	assert.deepEqual(init.headers, { cookie, accept: "application/json" });
	assert.equal(init.cache, "no-store");
	assert.equal(init.redirect, "error");
	assert.ok(init.signal instanceof AbortSignal);
	return response();
});
const location = (r) => new URL(r.headers.get("location"));

test("proxy matcher protects dashboards and does not recurse on auth API", () => {
	for (const url of ["/dashboard", "/dashboard/profile", "/dashboard/admin/users", "/login", "/register"]) {
		assert.equal(unstable_doesMiddlewareMatch({ config, url }), true);
	}
	for (const url of ["/api/auth/get-session", "/api/auth/sign-in/email", "/ai-assistant", "/batches"]) {
		assert.equal(unstable_doesMiddlewareMatch({ config, url }), false);
	}
});

test("signed-out visitors keep their callback URL without an auth request", async (t) => {
	const mocked = t.mock.method(globalThis, "fetch", () => assert.fail("Unexpected auth fetch"));
	const response = await proxy(req("/dashboard/profile?tab=contact", false));
	assert.equal(response.status, 307);
	assert.equal(location(response).pathname, "/login");
	assert.equal(location(response).searchParams.get("callbackURL"), "/dashboard/profile?tab=contact");
	assert.equal((await proxy(req("/login", false))).headers.get("x-middleware-next"), "1");
	assert.equal(mocked.mock.callCount(), 0);
});

test("valid session uses trusted API and allows dashboard/profile", async (t) => {
	stub(t, () => Response.json(session("user")));
	for (const path of ["/dashboard", "/dashboard/profile", "/dashboard/user/orders"]) {
		assert.equal((await proxy(req(path))).headers.get("x-middleware-next"), "1");
	}
});

test("each role can access only its own namespace and is redirected from login", async (t) => {
	for (const role of ["user", "operator", "admin"]) {
		const mocked = stub(t, () => Response.json(session(role)));
		for (const path of ["/login", "/register"]) {
			assert.equal(location(await proxy(req(path))).pathname, "/dashboard/" + role);
		}
		for (const otherRole of ["user", "operator", "admin"]) {
			const response = await proxy(req("/dashboard/" + otherRole));
			if (role === otherRole) assert.equal(response.headers.get("x-middleware-next"), "1");
			else assert.equal(location(response).pathname, "/unauthorized");
		}
		mocked.mock.restore();
	}
});

test("expired or invalid cookie returning null redirects to login", async (t) => {
	stub(t, () => Response.json(null));
	assert.equal(location(await proxy(req("/dashboard/admin"))).pathname, "/login");
});

test("authentication API errors and malformed session responses fail closed", async (t) => {
	for (const response of [
		() => new Response("upstream error", { status: 500 }),
		() => new Response("redirect", { status: 302, headers: { location: "https://other.example.test" } }),
		() => new Response("not JSON"),
		() => Response.json({ user: { id: "x", role: "admin" } }),
		() => Response.json({ ...session("admin"), session: { userId: "wrong" } }),
		() => { throw new Error("network down"); },
	]) {
		const mocked = stub(t, response);
		const result = await proxy(req("/dashboard/admin"));
		assert.equal(result.status, 503);
		assert.equal(result.headers.get("cache-control"), "no-store");
		assert.equal(result.headers.get("x-middleware-next"), null);
		mocked.mock.restore();
	}
});

test("missing auth configuration fails closed before sending cookies", async (t) => {
	const mocked = t.mock.method(globalThis, "fetch", () => assert.fail("Unexpected auth fetch"));
	delete process.env.BETTER_AUTH_URL;
	try {
		assert.equal((await proxy(req("/dashboard/profile"))).status, 503);
		assert.equal(mocked.mock.callCount(), 0);
	} finally {
		process.env.BETTER_AUTH_URL = authBase;
	}
});
