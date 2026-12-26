"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Leaf, Tractor } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function FarmerRegistrationCta() {
	const reduced = useReducedMotion();

	return (
		<section
			aria-labelledby="farmer-registration-heading"
			className="relative isolate overflow-hidden bg-[#ffe3a1] text-[#153c2b]"
		>
			<Leaf aria-hidden strokeWidth={0.6} className="absolute -bottom-16 -left-12 -z-10 size-56 -rotate-12 opacity-10" />
			<Leaf aria-hidden strokeWidth={0.6} className="absolute -top-16 -right-10 -z-10 size-52 rotate-45 opacity-10" />
			<motion.div
				initial={reduced ? false : { opacity: 0, y: 10 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.4 }}
				className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-10 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left"
			>
				<span className="grid size-16 shrink-0 place-items-center rounded-full bg-white/50">
					<Tractor aria-hidden className="size-8" />
				</span>
				<div className="max-w-2xl">
					<h2 id="farmer-registration-heading" className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
						Are you a farmer?
					</h2>
					<p className="mt-2 leading-6">
						Join KrishiHaat to showcase your harvest, receive pre-orders, and
						connect directly with buyers across Bangladesh.
					</p>
				</div>
				<Link
					href="/register?accountType=operator"
					className={buttonVariants({
						className: "group h-12 rounded-full bg-[#153c2b] px-6 text-white hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand lg:ml-auto",
					})}
				>
					Register as a Farmer
					<ArrowRight aria-hidden className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
				</Link>
			</motion.div>
		</section>
	);
}
