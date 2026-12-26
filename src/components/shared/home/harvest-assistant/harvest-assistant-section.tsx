"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, Leaf, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HarvestAssistantSection() {
	const reduced = useReducedMotion();
	const reveal = (delay: number) => ({
		variants: {
			hidden: { opacity: 0, y: 14 },
			visible: { opacity: 1, y: 0, transition: { delay, duration: 0.45 } },
		},
	});

	return (
		<section aria-labelledby="assistant-heading" className="bg-[#faf8ef]">
			<div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
				<motion.div
					initial={reduced ? "visible" : "hidden"}
					animate={reduced ? "visible" : undefined}
					whileInView="visible"
					viewport={{ once: true, amount: 0.2 }}
					className="relative isolate grid items-center gap-10 overflow-hidden rounded-[2rem] bg-[#e8f0da] px-5 py-9 text-[#153c2b] sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14"
				>
					<Leaf aria-hidden strokeWidth={0.5} className="absolute -bottom-24 -left-16 -z-10 size-80 -rotate-12 text-brand/10" />
					<motion.div {...reveal(0)}>
						<p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 text-xs font-semibold text-brand">
							<Sparkles aria-hidden className="size-4 text-amber-700" />
							AI-powered harvest discovery
						</p>
						<h2 id="assistant-heading" className="mt-5 max-w-md font-heading text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
							Find your next harvest <em className="text-brand">with AI.</em>
						</h2>
						<p className="mt-4 max-w-md leading-7 text-[#415b49]">
							Tell us what you’re looking for, how much you need, and your budget.
							Let our Harvest Assistant help you discover the right harvest.
						</p>
						<Link
							href="/ai-assistant"
							className={buttonVariants({
								className: "group mt-6 h-12 rounded-full bg-[#153c2b] px-5 text-white hover:bg-brand",
							})}
						>
							Try Harvest Assistant
							<ArrowRight aria-hidden className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
						</Link>
					</motion.div>

					<motion.div {...reveal(0.12)} className="relative mx-auto w-full max-w-lg">
						<div aria-hidden className="absolute inset-0 -z-10 rotate-3 rounded-3xl bg-[#c9dcae]" />
						<Card className="gap-5 rounded-3xl bg-white p-4 text-[#153c2b] shadow-xl shadow-brand/10 ring-brand/10 sm:p-7">
							<h3 className="flex items-center gap-3 text-lg font-semibold">
								<span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#ffdb82]">
									<Bot aria-hidden className="size-6" />
								</span>
								Harvest Assistant
							</h3>
							<motion.p {...reveal(0.45)} className="max-w-[90%] self-end rounded-2xl rounded-br-sm bg-[#205439] px-4 py-3 leading-6 text-white">
								<span className="sr-only">You: </span>
								Can I get 5 kg of mangoes within ৳800?
							</motion.p>
							<div className="relative max-w-[92%]">
								{!reduced && (
									<motion.div
										aria-hidden
										className="absolute flex gap-1.5 rounded-full bg-[#f1f5e9] p-4"
										variants={{
											hidden: { opacity: 0 },
											visible: { opacity: [0, 1, 1, 0], transition: { delay: 0.85, duration: 1 } },
										}}
									>
										{[0, 1, 2].map((i) => (
											<motion.span key={i} className="size-2 rounded-full bg-brand/70"
												variants={{ visible: { y: [0, -5, 0], transition: { delay: 1 + i * 0.12, duration: 0.45 } } }}
											/>
										))}
									</motion.div>
								)}
								<motion.p {...reveal(1.85)} className="rounded-2xl rounded-bl-sm bg-[#f1f5e9] px-4 py-3 leading-6">
									<span className="sr-only">Harvest Assistant: </span>
									Let’s find mango harvests that fit your budget, including delivery charges.
								</motion.p>
							</div>
							<p className="text-center text-xs text-muted-foreground">Example conversation</p>
						</Card>
						<motion.div aria-hidden className="absolute -top-5 right-3 text-amber-500"
							variants={{ visible: { y: reduced ? 0 : [0, -6, 0], transition: { duration: 2, repeat: 1 } } }}>
							<Sparkles className="size-9 fill-[#ffdb82]" />
						</motion.div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
