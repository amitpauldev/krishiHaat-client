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
import {
	HarvestRequestError,
	MAX_QUESTION_LENGTH,
	requestHarvestAssistant,
	type HarvestRecommendation,
	type ChatTurn,
	MAX_TURNS,
	restoreTurns,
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

const STORAGE_KEY = "krishihaat.harvest.chat.v1";

function AssistantReply({ text }: { text: string }) {
	const parts = text.split(/(https:\/\/(?:github\.com\/amitpauldev|www\.linkedin\.com\/in\/amitpauldev\/))(?=\s|$)/);
	return (
		<p className="leading-relaxed wrap-anywhere whitespace-pre-wrap">
			{parts.map((part, index) => index % 2 === 0 ? part : (
				<a key={index} href={part} target="_blank" rel="noopener noreferrer"
					className="font-medium text-brand underline underline-offset-4">{part}</a>
			))}
		</p>
	);
}

function Question({ text }: { text: string }) {
	return <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#17462e] px-4 py-3 wrap-anywhere whitespace-pre-wrap text-white">{text}</p>;
}

export default function HarvestChat() {
	const [turns, setTurns] = useState<ChatTurn[]>([]);
	const [ready, setReady] = useState(false);
	const [draft, setDraft] = useState("");
	const [message, setMessage] = useState("");
	const [error, setError] = useState<HarvestRequestError | null>(null);
	const [pending, setPending] = useState(false);
	const activeRequest = useRef<AbortController | null>(null);
	const input = useRef<HTMLTextAreaElement>(null);
	const log = useRef<HTMLDivElement>(null);
	const follow = useRef(true);
	const chatting = Boolean(turns.length || message);

	useEffect(() => {
		const frame = requestAnimationFrame(() => {
			try {
				setTurns(restoreTurns(localStorage.getItem(STORAGE_KEY)));
			} catch {
				// Storage can be blocked in private browsing.
			}
			setReady(true);
		});
		return () => {
			cancelAnimationFrame(frame);
			activeRequest.current?.abort();
			activeRequest.current = null;
		};
	}, []);

	useEffect(() => {
		if (follow.current && log.current) log.current.scrollTop = log.current.scrollHeight;
	}, [turns, message, pending]);

	function save(next: ChatTurn[]) {
		setTurns(next);
		try {
			if (next.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
			else localStorage.removeItem(STORAGE_KEY);
		} catch {
			// Keep the current conversation in memory.
		}
	}

	function edit(text: string) {
		setDraft(text);
		input.current?.focus();
	}

	function clearChat() {
		activeRequest.current?.abort();
		activeRequest.current = null;
		setPending(false);
		setError(null);
		setMessage("");
		save([]);
		edit("");
	}

	async function submit(text = draft, retry = false) {
		const question = text.trim();
		if (!ready || !question || question.length > MAX_QUESTION_LENGTH || activeRequest.current) return;
		const controller = new AbortController();
		activeRequest.current = controller;
		follow.current = true;
		if (!retry) setDraft("");
		input.current?.focus();
		setMessage(question);
		setError(null);
		setPending(true);
		const timeout = window.setTimeout(() => controller.abort(), 30_000);

		try {
			const result = await requestHarvestAssistant(question, { turns, signal: controller.signal });
			if (activeRequest.current !== controller) return;
			save([...turns, { id: crypto.getRandomValues(new Uint32Array(3)).join("-"), question, result }].slice(-MAX_TURNS));
			setMessage("");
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
		<div className={chatting
			? "mx-auto flex h-[calc(100dvh-5rem)] min-h-80 w-full max-w-4xl flex-col px-3 py-4 sm:px-8"
			: "mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 pt-10 pb-32 sm:px-8 sm:pt-16 lg:pb-44"}>
			{chatting ? (
				<>
					<header className="flex items-center justify-between border-b border-brand/15 pb-3">
						<h1 className="flex items-center gap-2 font-heading text-lg font-semibold"><Bot /> Harvest Assistant</h1>
						<Button variant="ghost" size="sm" onClick={clearChat}><RotateCcw /> Clear chat</Button>
					</header>
					<div ref={log} role="log" aria-label="Conversation"
						className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain py-5 pr-1"
						onScroll={({ currentTarget: el }) => {
							follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
						}}>
						{turns.map(({ id, question, result }) => (
							<div key={id} className="space-y-3 motion-safe:animate-in motion-safe:fade-in">
								<Question text={question} />
								<div className="flex items-start gap-2">
									<Bot aria-hidden className="size-8 shrink-0 rounded-full bg-brand/10 p-1.5 text-brand" />
									<div className="min-w-0 max-w-3xl rounded-2xl rounded-tl-sm border border-brand/10 bg-white p-4 shadow-sm">
										<AssistantReply text={result.reply} />
										{result.recommendations.length > 0 && (
											<>
												<div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
													{result.recommendations.map(batch => <BatchRecommendation key={batch.batchId} batch={batch} />)}
												</div>
												<p className="mt-3 text-xs text-[#526651]">Totals include delivery. Stock and price are confirmed at checkout.</p>
											</>
										)}
									</div>
								</div>
							</div>
						))}
						{message && <Question text={message} />}
						{pending && <p role="status" className="flex items-center gap-2 text-sm text-brand"><Loader2 className="size-4 motion-safe:animate-spin" /> Preparing your answer…</p>}
						{error && <div role="alert" className="rounded-xl bg-white p-4">
							<p>{error.message}</p>
							<Button variant="outline" size="sm" className="mt-2" onClick={() => void submit(message, true)}>Try again</Button>
						</div>}
					</div>
				</>
			) : (
				<>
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
					</div>
						<div className="mb-4 flex flex-wrap justify-center gap-2">
							{["Who are you?", "How do I order?"].map((question) => (
								<Button key={question} type="button" variant="outline" size="sm"
									className="rounded-full border-brand/20 text-brand hover:bg-brand/10"
									onClick={() => void submit(question)}>
									{question}
								</Button>
							))}
						</div>
				</>
			)}
			<form
				className="shrink-0 rounded-3xl border border-brand/20 bg-white p-3 shadow-xl shadow-brand/10 focus-within:ring-2 focus-within:ring-brand/40"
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
							Last 10 messages saved on this device. Recent chat may go to Gemini.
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
						onMouseDown={event => event.preventDefault()}
						disabled={!ready || pending || !draft.trim()}
						aria-label={pending ? "Sending" : "Send question"}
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
