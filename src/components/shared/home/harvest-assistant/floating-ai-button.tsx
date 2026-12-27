"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function FloatingAiButton() {
	const reduced = useReducedMotion();

	return (
		<Link
			href="/ai-assistant"
			aria-label="Ask AI Assistant"
			className="group fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-emerald-700 sm:right-[calc(1.75rem+env(safe-area-inset-right))] sm:bottom-[calc(1.75rem+env(safe-area-inset-bottom))] sm:size-16"
		>
			<span
				aria-hidden
				className="pointer-events-none absolute right-full mr-3 translate-x-2 rounded-full bg-[#103e31] px-4 py-2 text-sm font-medium whitespace-nowrap text-white opacity-0 shadow-lg group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-safe:transition-all"
			>
				Ask AI Assistant
			</span>
			<span
				aria-hidden
				className="relative grid size-full place-items-center rounded-full border border-white/60 bg-radial-[at_35%_12%] from-[#2ea67b] via-[#086446] to-[#07382e] shadow-[inset_0_2px_3px_#ffffff55,0_6px_18px_#043b3050,0_0_0_4px_#ffffff95] motion-safe:transition-transform motion-safe:group-hover:scale-105 motion-safe:group-active:scale-95"
			>
				<motion.span
					className="absolute -inset-1 rounded-full border border-emerald-400/60 shadow-[0_0_12px_#34d39966]"
					animate={reduced ? { scale: 1 } : { scale: [1, 1.14, 1], opacity: [0.85, 0.1, 0.85] }}
					transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
				/>
				<motion.svg
					viewBox="0 0 48 48"
					className="size-3/4 overflow-visible drop-shadow-md motion-safe:transition-[rotate] motion-safe:group-hover:-rotate-6"
					animate={{ y: reduced ? 0 : [0, -2, 0] }}
					transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
				>
					<path d="M24 14V7" stroke="white" strokeWidth="3" />
					<circle cx="24" cy="6" r="3.2" fill="#ffda77" />
					<rect x="2" y="22" width="44" height="11" rx="4" fill="#a7f3d0" />
					<rect x="6" y="12" width="36" height="29" rx="12" fill="#f7fffb" />
					<rect x="10" y="17" width="28" height="19" rx="8" fill="#082f2c" />
					<motion.g
						fill="#81ffda"
						className="drop-shadow-[0_0_2px_#39fabc]"
						animate={{ scaleY: reduced ? 1 : [1, 1, 0.12, 1, 1] }}
						transition={{ duration: 5, times: [0, 0.74, 0.76, 0.78, 1], repeat: Infinity }}
					>
						<rect x="16" y="22" width="4" height="7" rx="2" />
						<rect x="28" y="22" width="4" height="7" rx="2" />
					</motion.g>
					<path d="M21 30Q24 33 27 30" stroke="#81ffda" strokeWidth="1.6" strokeLinecap="round" fill="none" />
				</motion.svg>
				<motion.span
					className="absolute top-0 right-0 text-[#ffdb78] drop-shadow-sm"
					animate={{ scale: reduced ? 1 : [1, 0.8, 1], rotate: reduced ? 0 : [0, 12, 0] }}
					transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
				>
					<Sparkles className="size-4 fill-current sm:size-5" />
				</motion.span>
			</span>
		</Link>
	);
}
