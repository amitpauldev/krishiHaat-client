"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Scale, ShieldCheck, ShoppingBasket, Truck } from "lucide-react";
import { HarvestStep } from "./harvest-step";

const steps = [
	{
		icon: ShoppingBasket,
		title: "Choose a harvest",
		description:
			"Browse batches from verified farmer groups. Compare harvest dates and prices per kg.",
	},
	{
		icon: Scale,
		title: "Pre-order in kg",
		description:
			"Choose how much you need, from the minimum order up to the available quantity.",
	},
	{
		icon: ShieldCheck,
		title: "Pay securely",
		description:
			"Pay through SSLCommerz using bKash, Nagad, Rocket or a card to confirm your booking.",
	},
	{
		icon: Truck,
		title: "Get it delivered",
		description:
			"Farmers harvest, pack and dispatch your order. Track its progress from your dashboard.",
	},
];

export function HowItWorks() {
	const reduced = useReducedMotion();

	return (
		<motion.section
			aria-labelledby="how-it-works-title"
			className="bg-white"
			initial={reduced ? false : "hidden"}
			whileInView="visible"
			viewport={{ once: true, amount: 0.12 }}
		>
			<div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
				<motion.header
					className="text-center"
					variants={{
						hidden: { opacity: 0.7, y: 10 },
						visible: { opacity: 1, y: 0 },
					}}
					transition={{ duration: reduced ? 0 : 0.35 }}
				>
					<h2
						id="how-it-works-title"
						className="font-heading text-3xl font-semibold tracking-tight text-balance text-[#172f21] sm:text-4xl"
					>
						How KrishiHaat works
					</h2>
					<p className="mt-2 text-sm text-muted-foreground sm:text-base">
						From choosing a harvest to your doorstep
					</p>
				</motion.header>
				<ol className="mt-10 grid gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:mt-14 lg:grid-cols-4">
					{steps.map((step, index) => (
						<HarvestStep
							key={step.title}
							{...step}
							index={index}
							last={index === steps.length - 1}
							reduced={Boolean(reduced)}
						/>
					))}
				</ol>
			</div>
		</motion.section>
	);
}
