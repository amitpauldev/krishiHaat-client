"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
	ArrowUp,
	ArrowUpRight,
	Bot,
	Carrot,
	Loader2,
	MapPin,
	RotateCcw,
	Sparkles,
	Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
// import { authClient } from "@/lib/authentication/auth-client";
import {
	HarvestRequestError,
	MAX_QUESTION_LENGTH,
	requestHarvestAssistant,
	type HarvestRecommendation,
	type HarvestResult,
} from "@/features/harvest-assistant/harvest-assistant-api";

const currency = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2 });
const date = new Intl.DateTimeFormat("en-BD", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "Asia/Dhaka",
});
const taka = (amount: number) => `৳${currency.format(amount)}`;

function BatchRecommendation({ batch }: { batch: HarvestRecommendation }) {
	return (
		<article className="flex min-w-0 flex-col gap-3 rounded-xl border border-brand/15 bg-[#f5f8ee] p-4">
			<div>
				<h3 className="font-semibold wrap-anywhere">{batch.title}</h3>
				<p className="mt-1 text-xs text-[#526651]">
					{batch.district} · Harvest {date.format(new Date(batch.harvestDate))}
				</p>
			</div>
			<div className="text-sm">
				<p>
					{currency.format(batch.quantityKg)} kg · {taka(batch.pricePerKg)}/kg
				</p>
				<p className="text-xs text-[#526651]">
					Delivery: {taka(batch.deliveryCharge)}
				</p>
				<p className="mt-2 text-lg font-bold text-brand">
					{taka(batch.totalAmount)}{" "}
					<span className="text-xs font-normal">total</span>
				</p>
			</div>
			<Link
				href={batch.detailsPath}
				className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
			>
				View batch <ArrowUpRight aria-hidden className="size-4" />
			</Link>
		</article>
	);
}

const prompts = [
	{
		icon: Wallet,
		title: "Set a budget",
		text: "Can I get 5 kg of mangoes for ৳800?",
		tint: "bg-[#ffedbf] text-[#93560c]",
	},
	{
		icon: Carrot,
		title: "Explore crops",
		text: "Which vegetables are in season this month?",
		tint: "bg-[#dff0cf] text-brand",
	},
	{
		icon: MapPin,
		title: "Find local farms",
		text: "What’s available from farms in Rajshahi?",
		tint: "bg-[#ffe4d6] text-[#a64b2c]",
	},
];

export default function HarvestChat() {
	const [draft, setDraft] = useState("");
	const [message, setMessage] = useState("");
	const [result, setResult] = useState<HarvestResult | null>(null);
	const [error, setError] = useState<HarvestRequestError | null>(null);
	const [pending, setPending] = useState(false);
	const activeRequest = useRef<AbortController | null>(null);
	// const { data: session, isPending: sessionPending } = authClient.useSession();
	const input = useRef<HTMLTextAreaElement>(null);

	useEffect(
		() => () => {
			activeRequest.current?.abort();
			activeRequest.current = null;
		},
		[],
	);

	function edit(text: string) {
		setDraft(text);
		setMessage("");
		setResult(null);
		setError(null);
		input.current?.focus();
	}

	async function submit() {
		const question = draft.trim();
		if (
			!question ||
			question.length > MAX_QUESTION_LENGTH ||
			activeRequest.current
		)
			return;
		const controller = new AbortController();
		activeRequest.current = controller;
		setMessage(question);
		setResult(null);
		setError(null);
		setPending(true);
		const timeout = window.setTimeout(() => controller.abort(), 30_000);

		try {
			// const { data, error: tokenError } = await authClient.token({ fetchOptions: { signal: controller.signal } });
			if (controller.signal.aborted) throw new Error("Request timed out");
			// if (tokenError || !data?.token) {
			// 	if (tokenError?.status && tokenError.status >= 500) {
			// 		throw new HarvestRequestError("Unable to check your session. Please try again.", "unavailable");
			// 	}
			// 	throw new HarvestRequestError("Please sign in to use the Harvest Assistant.", "sign-in");
			// }
			// const response = await requestHarvestAssistant(question, data.token, {
			// 	signal: controller.signal,
			// });
			const response = await requestHarvestAssistant(question, {
				signal: controller.signal,
			});

			if (activeRequest.current !== controller) return;
			setResult(response);
			setDraft("");
		} catch (problem) {
			if (activeRequest.current !== controller) return;
			setError(
				problem instanceof HarvestRequestError
					? problem
					: new HarvestRequestError(
							controller.signal.aborted
								? "The request timed out. Please try again."
								: "Something went wrong. Please try again.",
							"unavailable",
						),
			);
		} finally {
			window.clearTimeout(timeout);
			if (activeRequest.current === controller) {
				activeRequest.current = null;
				setPending(false);
			}
		}
	}

	return (
		<div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 pt-10 pb-32 sm:px-8 sm:pt-16 lg:pb-44">
			<header className="text-center">
				<div className="relative mx-auto mb-5 grid size-16 place-items-center rounded-[1.4rem] bg-[#17462e] text-white shadow-lg shadow-brand/15">
					<Bot aria-hidden className="size-9" />
					<Sparkles
						aria-hidden
						className="absolute -top-2 -right-3 size-7 fill-[#ffcd65] text-[#eba52a]"
					/>
				</div>
				<p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">
					Harvest Assistant
				</p>
				<h1 className="mt-3 font-heading text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
					What’s on your <em className="text-brand">shopping list?</em>
				</h1>
				<p className="mt-3 text-balance text-[#526651]">
					Start with a crop, a quantity or a budget in taka.
				</p>
			</header>

			<div className="my-7 sm:my-9">
				{message ? (
					<div className="space-y-4">
						<p className="ml-auto max-h-44 w-fit max-w-[85%] overflow-auto rounded-2xl rounded-br-sm bg-[#17462e] px-5 py-3 wrap-anywhere whitespace-pre-wrap text-white">
							{message}
						</p>
						<div
							className="rounded-2xl rounded-bl-sm border border-brand/10 bg-white p-5"
							aria-busy={pending}
						>
							{pending ? (
								<p role="status" className="flex items-center gap-2 text-brand">
									<Loader2
										aria-hidden
										className="size-4 motion-safe:animate-spin"
									/>{" "}
									Finding matching harvests…
								</p>
							) : error ? (
								<div role="alert">
									<p>{error.message}</p>
									{error.kind === "sign-in" && (
										<Link
											href="/login?callbackURL=%2Fai-assistant"
											className="mt-2 inline-flex font-semibold text-brand hover:underline"
										>
											Sign in
										</Link>
									)}
								</div>
							) : result ? (
								<>
									<p
										role="status"
										className="wrap-anywhere whitespace-pre-wrap"
									>
										{result.reply}
									</p>
									{result.recommendations.length > 0 && (
										<>
											<div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
												{result.recommendations.map((batch) => (
													<BatchRecommendation
														key={batch.batchId}
														batch={batch}
													/>
												))}
											</div>
											<p className="mt-3 text-xs text-[#526651]">
												Totals include delivery. Stock and price are confirmed
												at checkout.
											</p>
										</>
									)}
								</>
							) : null}
							{!pending && (
								<Link
									href="/batches"
									className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
								>
									Browse batches <ArrowUpRight aria-hidden className="size-4" />
								</Link>
							)}
						</div>
						<Button
							type="button"
							variant="ghost"
							disabled={pending}
							onClick={() => edit("")}
						>
							<RotateCcw /> Start over
						</Button>
					</div>
				) : (
					<div className="grid gap-3 sm:grid-cols-3">
						{prompts.map(({ icon: Icon, title, text, tint }) => (
							<Button
								key={title}
								variant="outline"
								onClick={() => edit(text)}
								className="group grid h-auto grid-cols-[auto_1fr_auto] justify-items-start gap-x-3 gap-y-1 rounded-2xl border-brand/10 bg-white/85 p-3 text-left whitespace-normal shadow-sm hover:border-brand/30 hover:bg-white motion-safe:transition-all motion-safe:hover:-translate-y-1 sm:grid-cols-[1fr_auto] sm:gap-y-3 sm:p-5"
							>
								<span
									className={`col-start-1 row-span-2 row-start-1 grid size-10 place-items-center rounded-xl sm:row-span-1 ${tint}`}
								>
									<Icon aria-hidden className="size-5" />
								</span>
								<ArrowUpRight
									aria-hidden
									className="col-start-3 row-span-2 row-start-1 text-brand/60 group-hover:text-brand sm:col-start-2 sm:row-span-1"
								/>
								<span className="col-start-2 row-start-1 font-semibold sm:col-span-2 sm:row-start-2">
									{title}
								</span>
								<span className="col-start-2 text-sm leading-5 font-normal text-[#536453] sm:col-span-2">
									{text}
								</span>
							</Button>
						))}
					</div>
				)}
			</div>

			<form
				className="rounded-3xl border border-brand/20 bg-white p-3 shadow-xl shadow-brand/10 focus-within:ring-2 focus-within:ring-brand/40"
				onSubmit={(event) => {
					event.preventDefault();
					void submit();
				}}
			>
				<Textarea
					ref={input}
					aria-label="Your harvest question"
					placeholder="Ask about a harvest…"
					value={draft}
					onChange={(event) => setDraft(event.target.value)}
					maxLength={MAX_QUESTION_LENGTH}
					disabled={pending}
					onKeyDown={(event) => {
						if (
							event.key === "Enter" &&
							!event.shiftKey &&
							!event.nativeEvent.isComposing
						) {
							event.preventDefault();
							event.currentTarget.form?.requestSubmit();
						}
					}}
					className="max-h-44 resize-none border-0 shadow-none focus-visible:ring-0 md:text-base"
				/>
				<div className="flex items-center justify-between gap-3 pl-2">
					<div className="space-y-1 text-xs text-[#526651]">
						<p>
							<strong className="text-brand">Powered by Gemini</strong> ·
							Questions are sent to Gemini. No personal or payment details.
						</p>
						{/* {!sessionPending && !session && (
							<p>
								<Link
									href="/login?callbackURL=%2Fai-assistant"
									className="font-semibold text-brand hover:underline"
								>
									Sign in
								</Link>{" "}
								to ask a question.
							</p>
						)} */}
					</div>
					<Button
						type="submit"
						disabled={pending || !draft.trim()}
						aria-label={pending ? "Searching" : "Send question"}
						className="size-11 rounded-full bg-[#17462e] text-white hover:bg-brand"
					>
						{pending ? (
							<Loader2
								aria-hidden
								className="size-5 motion-safe:animate-spin"
							/>
						) : (
							<ArrowUp aria-hidden className="size-5" />
						)}
					</Button>
				</div>
			</form>
		</div>
	);
}
