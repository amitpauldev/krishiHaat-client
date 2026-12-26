"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Bot, Carrot, MapPin, RotateCcw, Sparkles, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const prompts = [
	{ icon: Wallet, title: "Set a budget", text: "Can I get 5 kg of mangoes for ৳800?", tint: "bg-[#ffedbf] text-[#93560c]" },
	{ icon: Carrot, title: "Explore crops", text: "Which vegetables are in season this month?", tint: "bg-[#dff0cf] text-brand" },
	{ icon: MapPin, title: "Find local farms", text: "What’s available from farms in Rajshahi?", tint: "bg-[#ffe4d6] text-[#a64b2c]" },
];

export default function HarvestChat() {
	const [draft, setDraft] = useState("");
	const [message, setMessage] = useState("");
	const input = useRef<HTMLTextAreaElement>(null);

	function edit(text: string) {
		setDraft(text);
		setMessage("");
		input.current?.focus();
	}

	return (
		<div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 pt-10 pb-32 sm:px-8 sm:pt-16 lg:pb-44">
			<header className="text-center">
				<div className="relative mx-auto mb-5 grid size-16 place-items-center rounded-[1.4rem] bg-[#17462e] text-white shadow-lg shadow-brand/15">
					<Bot aria-hidden className="size-9" />
					<Sparkles aria-hidden className="absolute -top-2 -right-3 size-7 fill-[#ffcd65] text-[#eba52a]" />
				</div>
				<p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">Harvest Assistant</p>
				<h1 className="mt-3 font-heading text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
					What’s on your <em className="text-brand">shopping list?</em>
				</h1>
				<p className="mt-3 text-balance text-[#526651]">
					Start with a crop, a quantity or a budget in taka.
				</p>
			</header>

			<div className="my-7 sm:my-9">
				{message ? (
					<div role="status" className="space-y-4">
						<p className="ml-auto max-h-44 w-fit max-w-[85%] overflow-auto rounded-2xl rounded-br-sm bg-[#17462e] px-5 py-3 wrap-anywhere whitespace-pre-wrap text-white">{message}</p>
						<div className="w-fit rounded-2xl rounded-bl-sm border border-brand/10 bg-white p-5">
							<p>AI replies are coming soon. You can explore current harvests in the meantime.</p>
							<Link href="/batches" className="mt-2 inline-flex items-center gap-1 font-semibold text-brand hover:underline">
								Browse batches <ArrowUpRight aria-hidden className="size-4" />
							</Link>
						</div>
						<Button variant="ghost" onClick={() => edit("")}><RotateCcw /> Start over</Button>
					</div>
				) : (
					<div className="grid gap-3 sm:grid-cols-3">
						{prompts.map(({ icon: Icon, title, text, tint }) => (
							<Button key={title} variant="outline" onClick={() => edit(text)}
								className="group grid h-auto grid-cols-[auto_1fr_auto] justify-items-start gap-x-3 gap-y-1 rounded-2xl border-brand/10 bg-white/85 p-3 text-left whitespace-normal shadow-sm hover:border-brand/30 hover:bg-white motion-safe:transition-all motion-safe:hover:-translate-y-1 sm:grid-cols-[1fr_auto] sm:gap-y-3 sm:p-5">
								<span className={`col-start-1 row-span-2 row-start-1 grid size-10 place-items-center rounded-xl sm:row-span-1 ${tint}`}>
									<Icon aria-hidden className="size-5" />
								</span>
								<ArrowUpRight aria-hidden className="col-start-3 row-span-2 row-start-1 text-brand/60 group-hover:text-brand sm:col-start-2 sm:row-span-1" />
								<span className="col-start-2 row-start-1 font-semibold sm:col-span-2 sm:row-start-2">{title}</span>
								<span className="col-start-2 text-sm leading-5 font-normal text-[#536453] sm:col-span-2">{text}</span>
							</Button>
						))}
					</div>
				)}
			</div>

			<form className="rounded-3xl border border-brand/20 bg-white p-3 shadow-xl shadow-brand/10 focus-within:ring-2 focus-within:ring-brand/40"
				onSubmit={(event) => {
					event.preventDefault();
					if (!draft.trim()) return;
					setMessage(draft.trim());
					setDraft("");
				}}>
				<Textarea ref={input} aria-label="Your harvest question" placeholder="Ask about a harvest…"
					value={draft} onChange={(event) => setDraft(event.target.value)}
					onKeyDown={(event) => {
						if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
							event.preventDefault();
							event.currentTarget.form?.requestSubmit();
						}
					}}
					className="max-h-44 resize-none border-0 shadow-none focus-visible:ring-0 md:text-base" />
				<div className="flex items-center justify-between gap-3 pl-2">
					<p className="text-xs text-muted-foreground"><strong className="text-brand">Preview</strong> · AI replies coming soon</p>
					<Button type="submit" disabled={!draft.trim()} aria-label="Preview message" className="size-11 rounded-full bg-[#17462e] text-white hover:bg-brand">
						<ArrowUp className="size-5" />
					</Button>
				</div>
			</form>
		</div>
	);
}
