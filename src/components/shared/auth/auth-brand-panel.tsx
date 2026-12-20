import Image from "next/image";
import Link from "next/link";
import {
	BadgeCheck,
	CreditCard,
	Leaf,
	ShieldCheck,
	ShoppingBasket,
	Sprout,
} from "lucide-react";

const HIGHLIGHTS = [
	{
		icon: ShoppingBasket,
		title: "Buyers pre-order in kg",
		description:
			"Reserve fresh harvest by the kilogram and pay securely with SSLCommerz.",
	},
	{
		icon: Sprout,
		title: "Farmer groups sell before harvest",
		description:
			"List upcoming harvest after a quick verification and get paid on time.",
	},
	{
		icon: ShieldCheck,
		title: "Admin accounts are created by KrishiHaat",
		description:
			"Not here — admin access is set up internally by the KrishiHaat team.",
	},
] as const;

export function AuthBrandPanel() {
	return (
		<aside className="relative isolate flex flex-col justify-between overflow-hidden rounded-3xl bg-brand p-6 text-white shadow-sm sm:p-9 lg:p-10 xl:p-12">
			{/* Decorative background */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-fresh/25 blur-3xl"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -bottom-32 -left-24 -z-10 size-96 rounded-full bg-harvest/20 blur-3xl"
			/>
			<Leaf
				aria-hidden="true"
				className="pointer-events-none absolute -top-6 right-10 -z-10 size-44 rotate-12 text-white/[0.06]"
			/>
			<svg
				aria-hidden="true"
				viewBox="0 0 600 180"
				preserveAspectRatio="none"
				className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-36 w-full text-white/[0.05]"
			>
				<path
					d="M0 120 C120 60 220 150 340 100 C450 54 520 96 600 70 L600 180 L0 180 Z"
					fill="currentColor"
				/>
				<path
					d="M0 150 C140 105 250 165 380 130 C490 100 550 130 600 112 L600 180 L0 180 Z"
					fill="currentColor"
				/>
			</svg>

			<div className="relative z-10 hidden items-center justify-between gap-4 lg:flex">
				<Link
					href="/"
					className="inline-flex items-center rounded-2xl bg-white/95 px-4 py-2.5 shadow-lg shadow-black/10 outline-none transition-colors hover:bg-white focus-visible:ring-3 focus-visible:ring-white/50"
				>
					<Image
						src="/logo.png"
						alt="krishihaat logo"
						width={400}
						height={97}
						className="h-8 w-auto"
					/>
				</Link>
				<span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85 backdrop-blur-sm">
					<Leaf className="size-3.5 text-fresh" aria-hidden="true" />
					Farm to Home
				</span>
			</div>

			<div className="relative z-10 my-8 flex flex-col gap-6 lg:my-10">
				<div>
					<p className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-fresh uppercase">
						<span aria-hidden="true" className="h-px w-6 bg-fresh" />
						Why KrishiHaat
					</p>
					<h2 className="max-w-xl font-serif text-3xl leading-[1.15] font-bold tracking-tight text-balance sm:text-4xl xl:text-[2.6rem]">
						One place for the harvest,{" "}
						<span className="text-harvest">from the field to the city.</span>
					</h2>
					<p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-[15px]">
						KrishiHaat connects verified farmer groups with buyers who want
						fresh, traceable produce — pre-ordered before it leaves the soil.
					</p>
				</div>

				<ul className="flex flex-col gap-3.5">
					{HIGHLIGHTS.map((item) => {
						const Icon = item.icon;

						return (
							<li
								key={item.title}
								className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm"
							>
								<span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-fresh/15 text-fresh">
									<Icon className="size-5" aria-hidden="true" />
								</span>
								<div className="min-w-0">
									<h3 className="text-sm leading-snug font-semibold text-white sm:text-[15px]">
										{item.title}
									</h3>
									<p className="mt-1 text-[13px] leading-relaxed text-white/70">
										{item.description}
									</p>
								</div>
							</li>
						);
					})}
				</ul>
			</div>

			<div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-white/65">
				<span className="inline-flex items-center gap-1.5">
					<BadgeCheck className="size-3.5 text-fresh" aria-hidden="true" />
					Verified farmer groups
				</span>
				<span className="inline-flex items-center gap-1.5">
					<CreditCard className="size-3.5 text-fresh" aria-hidden="true" />
					SSLCommerz secured payments
				</span>
			</div>
		</aside>
	);
}
