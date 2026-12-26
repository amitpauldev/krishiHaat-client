"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, Handshake, Leaf, Map, MapPin, PackageOpen, Scale, Sprout, Tractor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getOpenBatches } from "../open-batches";
import { AnimatedCounter } from "./animated-counter";
import { marketStats } from "./market-stats";

const benefits = [
	[Handshake, "Support local farmers", "Your pre-orders help farmers plan their harvest around real demand."],
	[MapPin, "Know where it grows", "See the farm, district and harvest date for each batch."],
	[Sprout, "Fresh from the harvest", "Reserve seasonal produce before it leaves the farm."],
] as const;

const metrics = [
	["farms", Tractor, "Participating farms"],
	["count", PackageOpen, "Open batches"],
	["weight", Scale, "Available harvest"],
	["districts", Map, "Districts covered"],
] as const;

function HarvestFigures() {
	const [stats, setStats] = useState<ReturnType<typeof marketStats> | null>(null);
	const [failed, setFailed] = useState(false);
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		let active = true;
		getOpenBatches()
			.then(({ data }) => {
				if (active) setStats(marketStats(data));
			})
			.catch(() => {
				if (active) setFailed(true);
			});
		return () => { active = false; };
	}, [attempt]);

	if (failed) return (
		<div role="alert" className="space-y-4 text-center">
			<p>Harvest figures are unavailable.</p>
			<Button variant="secondary" onClick={() => {
				setFailed(false);
				setAttempt((n) => n + 1);
			}}>Try again</Button>
		</div>
	);

	return (
		<div aria-label="Open harvests with stock" role="group" aria-busy={!stats}
			className="grid grid-cols-2 gap-3 pb-6 sm:gap-5">
			{metrics.map(([key, Icon, label], i) => (
				<motion.div key={key} className="even:relative even:top-6"
					initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }} transition={{ type: "spring", delay: i * 0.09, damping: 18 }}>
					<Card className="group h-full gap-2 rounded-3xl rounded-tr-sm bg-white/10 p-4 text-white ring-white/15 backdrop-blur-sm transition-colors hover:bg-white/15 motion-safe:transition-all motion-safe:hover:-translate-y-1 sm:p-6">
						<Icon aria-hidden className="mb-3 size-6 text-[#c5dfac] motion-safe:transition-transform motion-safe:group-hover:-rotate-12" />
						{stats ? (
							<strong className="font-heading text-3xl leading-tight font-semibold wrap-anywhere text-[#ffd075] sm:text-4xl xl:text-5xl">
								<AnimatedCounter value={stats[key]} />
								{key === "weight" && <span className="text-xl"> kg</span>}
							</strong>
						) : <Skeleton className="h-10 w-3/4 bg-white/15" />}
						<span className="text-sm text-white/90 sm:text-base">{label}</span>
					</Card>
				</motion.div>
			))}
		</div>
	);
}

export default function WhyBuyFromFarmers() {
	return (
		<MotionConfig reducedMotion="user">
			<section aria-labelledby="farmer-benefits" className="relative isolate overflow-hidden bg-[#123c2c] text-[#fffbed]">
				<div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_45%,#38643e,transparent_60%)]" />
				<Leaf aria-hidden strokeWidth={0.4} className="absolute -right-20 -bottom-24 -z-10 size-96 -rotate-12 text-white/10" />
				<div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
					<div>
						<motion.h2 id="farmer-benefits" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }} className="font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
							Good for you. <span className="block text-[#ffd075]">Better for farmers.</span>
						</motion.h2>
						<ul className="my-8 space-y-6">
							{benefits.map(([Icon, title, copy], i) => (
								<motion.li key={title} className="flex gap-4" initial={{ opacity: 0, x: -14 }}
									whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
									<span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#ffd075]/10 text-[#ffd075]">
										<Icon aria-hidden className="size-5" />
									</span>
									<div>
										<h3 className="font-semibold">{title}</h3>
										<p className="mt-1 text-sm leading-6 text-white/80">{copy}</p>
									</div>
								</motion.li>
							))}
						</ul>
						<Link href="/batches" className="group inline-flex items-center gap-3 rounded-full bg-[#ffd075] px-6 py-3 font-semibold text-[#123c2c] hover:bg-[#ffdc98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
							Explore harvests <ArrowRight aria-hidden className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
						</Link>
					</div>
					<HarvestFigures />
				</div>
			</section>
		</MotionConfig>
	);
}
