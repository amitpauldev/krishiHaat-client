"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BatchCard } from "@/features/batches/components/batch-card";
import type { Batch } from "@/features/batches";
import { getOpenBatches } from "../open-batches";

const grid = "grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3";

export function OpenHarvestBatches() {
	const [batches, setBatches] = useState<Batch[] | null>(null);
	const [failed, setFailed] = useState(false);
	const [attempt, setAttempt] = useState(0);
	const reduceMotion = useReducedMotion();

	useEffect(() => {
		let active = true;
		getOpenBatches()
			.then(({ data }) => {
				if (active) {
					setBatches(
						data
							.filter(
								(batch) => batch.status === "open" && batch.availableKg > 0,
							)
							.slice(0, 6),
					);
				}
			})
			.catch(() => {
				if (active) setFailed(true);
			});
		return () => {
			active = false;
		};
	}, [attempt]);

	return (
		<section
			aria-labelledby="open-harvest-heading"
			className="border-y border-brand/10 bg-[#f3f6ec]"
		>
			<div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
				<header className="mb-7 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
					<div>
						<h2
							id="open-harvest-heading"
							className="font-heading text-3xl font-semibold tracking-tight text-[#172f21] sm:text-4xl"
						>
							Open harvest batches
						</h2>
						<p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
							The newest batches from verified farmer groups, still open for
							pre-order.
						</p>
					</div>
					<Link
						href="/batches"
						className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-brand/25 bg-white px-4 text-sm font-semibold text-brand transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-brand"
					>
						View all harvests <ArrowUpRight aria-hidden className="size-4" />
					</Link>
				</header>
				{failed ? (
					<div
						role="alert"
						className="rounded-3xl border bg-white p-8 text-center"
					>
						<p className="mb-4">We couldn’t load the harvests.</p>
						<Button
							variant="outline"
							onClick={() => {
								setFailed(false);
								setAttempt((value) => value + 1);
							}}
						>
							Try again
						</Button>
					</div>
				) : batches === null ? (
					<div role="status" className={grid}>
						<span className="sr-only">Loading open harvest batches</span>
						{Array.from({ length: 6 }, (_, index) => (
							<div
								key={index}
								aria-hidden
								className="overflow-hidden rounded-3xl border bg-white motion-safe:animate-pulse"
							>
								<div className="aspect-[1.65] bg-secondary" />
								<div className="space-y-4 p-5">
									<div className="h-5 w-3/4 rounded bg-muted" />
									<div className="h-3 w-1/2 rounded bg-muted" />
									<div className="mt-8 h-8 rounded bg-muted" />
								</div>
							</div>
						))}
					</div>
				) : batches.length === 0 ? (
					<div
						role="status"
						className="rounded-3xl border bg-white p-10 text-center"
					>
						<Sprout aria-hidden className="mx-auto mb-3 size-7 text-brand" />
						<p>No harvests are available for pre-order right now.</p>
					</div>
				) : (
					<ul className={grid}>
						{batches.map((batch, index) => (
							<motion.li
								key={batch._id}
								className="grid min-w-0"
								initial={reduceMotion ? false : { opacity: 0.8, y: 12 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.1 }}
								transition={{
									duration: reduceMotion ? 0 : 0.32,
									delay: reduceMotion ? 0 : index * 0.04,
								}}
							>
								<BatchCard batch={batch} />
							</motion.li>
						))}
					</ul>
				)}
			</div>
		</section>
	);
}
