"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { BadgeCheck, CalendarDays, Pause, Play, Sparkles } from "lucide-react";
import type { Batch } from "@/features/batches";
import { getOpenBatches } from "../open-batches";
import { formatTaka } from "@/features/user-dashboard/overview/overview-utils";

function daysUntil(date: string) {
	const days = Math.ceil((new Date(date).getTime() - Date.now()) / 86_400_000);
	if (!Number.isFinite(days)) return "Harvest date to be announced";
	if (days < 0) return "Harvest season";
	if (days === 0) return "Harvesting today";
	return `Harvest in ${days} day${days === 1 ? "" : "s"}`;
}

export function HeroEntrance({ children }: { children: ReactNode }) {
	const artwork = useRef<HTMLDivElement>(null);
	const visible = useInView(artwork);
	const reduceMotion = useReducedMotion();
	const [paused, setPaused] = useState(false);
	const [batch, setBatch] = useState<Batch | null>(null);
	const moving = visible && !reduceMotion && !paused;

	useEffect(() => {
		let current = true;
		getOpenBatches()
			.then(({ data }) => {
				const featured = data
					.filter((item) => item.status === "open" && item.availableKg > 0)
					.sort((a, b) => b.availableKg - a.availableKg)[0];
				if (current) setBatch(featured ?? null);
			})
			.catch(() => {
				if (current) setBatch(null);
			});
		return () => {
			current = false;
		};
	}, []);

	return (
		<div
			ref={artwork}
			className="relative col-start-2 row-start-2 flex aspect-[1.14] items-center md:row-span-3 md:row-start-1"
		>
			<div
				aria-hidden
				className="absolute inset-x-[6%] inset-y-[13%] -rotate-12 rounded-[50%] bg-[#edf3e1]"
			/>
			<motion.div
				className="relative w-full"
				initial={false}
				animate={visible && !reduceMotion ? { y: [6, 0] } : { y: 0 }}
				transition={{ duration: 0.45 }}
			>
				{children}
			</motion.div>

			{/* Mobile and tablet view */}
			<div className="absolute top-[4%] left-0 z-20 hidden sm:block lg:hidden rounded-full border border-brand/10 bg-white/95 px-3 py-2 text-[10px] font-semibold text-brand shadow-lg shadow-brand/10 sm:left-[-2%] sm:text-xs">
				<span className="mr-1.5 inline-block size-2 rounded-full bg-brand" />{" "}
				Straight from local farms
			</div>

			{batch ? (
				<>
					<motion.div
						className="absolute top-[2%] left-0 hidden lg:block z-20 w-[min(13.5rem,73%)] rounded-2xl border border-[#e6e8da] bg-white/95 p-3 shadow-[0_16px_42px_rgba(28,54,34,.14)] backdrop-blur-sm sm:top-[5%] sm:left-[-2%] sm:w-56 sm:rounded-3xl sm:p-4"
						initial={false}
						animate={
							moving
								? { y: [0, -5, 0], rotate: [-1, 0, -1] }
								: { y: 0, rotate: 0 }
						}
						transition={
							moving
								? { duration: 5.6, repeat: Infinity, ease: "easeInOut" }
								: { duration: 0.25 }
						}
					>
						<div className="flex items-start justify-between gap-2">
							<div className="min-w-0">
								<p className="flex items-center gap-1 text-[9px] font-bold tracking-[.14em] text-brand uppercase sm:text-[10px]">
									<Sparkles aria-hidden className="size-3 text-harvest" /> Fresh
									pick
								</p>
								<p className="mt-1 truncate font-heading text-sm font-semibold text-[#183825] sm:text-base">
									{batch.cropName}
								</p>
								<p className="truncate text-[10px] text-muted-foreground sm:text-xs">
									{batch.district} · {batch.farmName}
								</p>
							</div>
							<BadgeCheck
								aria-label="Verified farmer group"
								className="size-4 shrink-0 text-brand"
							/>
						</div>
						<div className="mt-2 flex items-end justify-between gap-1 border-t border-[#e9ecdf] pt-2">
							<div className="flex min-w-0 items-center gap-1 text-[9px] text-muted-foreground sm:text-[10px]">
								<CalendarDays
									aria-hidden
									className="size-3 shrink-0 text-brand"
								/>
								<span className="truncate">{daysUntil(batch.harvestDate)}</span>
							</div>
							<p className="shrink-0 font-heading text-sm font-semibold text-brand sm:text-base">
								{formatTaka(batch.pricePerKg)}
								<span className="font-sans text-[9px] font-normal text-muted-foreground">
									/kg
								</span>
							</p>
						</div>
					</motion.div>
					<motion.div
						className="absolute right-0 bottom-[11%] z-20 hidden lg:block rounded-full border border-brand/10 bg-white/95 px-2.5 py-1.5 text-[9px] font-semibold text-brand shadow-lg shadow-brand/10 sm:right-[-2%] sm:bottom-[14%] sm:px-3 sm:py-2 sm:text-[11px]"
						animate={moving ? { y: [0, 4, 0] } : { y: 0 }}
						transition={
							moving
								? {
										duration: 4.2,
										repeat: Infinity,
										ease: "easeInOut",
										delay: 0.4,
									}
								: { duration: 0.25 }
						}
					>
						{batch.availableKg.toLocaleString("en-BD")} kg available
					</motion.div>
				</>
			) : (
				<div className="absolute top-[4%] left-0 z-20 rounded-full border border-brand/10 bg-white/95 px-3 py-2 text-[10px] font-semibold text-brand shadow-lg shadow-brand/10 sm:left-[-2%] sm:text-xs">
					<span className="mr-1.5 inline-block size-2 rounded-full bg-brand" />{" "}
					Straight from local farms
				</div>
			)}

			{/* <button
				type="button"
				aria-label={
					paused ? "Play harvest animation" : "Pause harvest animation"
				}
				onClick={() => setPaused((value) => !value)}
				className="absolute right-0 bottom-0 hidden lg:grid z-30 size-9 place-items-center rounded-full border border-brand/20 bg-white text-brand shadow-sm hover:bg-secondary focus-visible:outline-2 focus-visible:outline-brand motion-reduce:hidden md:size-11"
			>
				{paused ? (
					<Play aria-hidden className="size-4" />
				) : (
					<Pause aria-hidden className="size-4" />
				)}
			</button> */}
		</div>
	);
}
