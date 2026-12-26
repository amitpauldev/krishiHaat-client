import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/navbar/nav-config";
import { CROP_CATEGORIES } from "@/features/admin-dashboard/manage-crops/crop-constants";
import { Logo } from "../navbar/logo";
import Image from "next/image";

const address = "Krishi Khamar Sarak, Farmgate, Dhaka 1215";
const contacts = [
	{
		icon: Mail,
		label: "hello@krishihaat.com",
		href: "mailto:hello@krishihaat.com",
	},
	{ icon: Phone, label: "+880 1700-445566", href: "tel:+8801700445566" },
	{
		icon: MapPin,
		label: address,
		href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
	},
];
const heading = "mb-4 font-heading text-xl font-semibold text-white";
const link =
	"transition-colors hover:text-harvest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-harvest";

export default function Footer() {
	return (
		<footer className="bg-[#173b29] text-sm leading-6 text-[#deeadf]">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-2 gap-x-5 gap-y-9 py-10 sm:gap-x-10 sm:py-14 lg:grid-cols-[1.4fr_0.9fr_0.85fr_1.15fr]">
					<div className="col-span-2 lg:col-span-1">
						<div className="inline-flex items-center rounded-2xl bg-white/95 px-4 py-2.5 shadow-lg shadow-black/10 outline-none transition-colors hover:bg-white focus-visible:ring-3 focus-visible:ring-white/50">
							<Logo />
						</div>
						<p className="mt-4 max-w-xs">
							Pre-order the season’s harvest straight from Bangladeshi farmer
							groups. Fair prices for farmers, fresh food for you.
						</p>
						<div className="mt-5 flex gap-3">
							{contacts.map(({ icon: Icon, href, label }) => (
								<a
									key={href}
									href={href}
									aria-label={label}
									className={`grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/15 ${link}`}
								>
									<Icon aria-hidden className="size-4" />
								</a>
							))}
						</div>
					</div>
					<nav aria-label="Explore">
						<h2 className={heading}>Explore</h2>
						<ul className="space-y-2">
							{NAV_ITEMS.map(({ href, label }) => (
								<li key={href}>
									<Link href={href} className={link}>
										{label}
									</Link>
								</li>
							))}
							<li>
								<Link
									href="/register"
									className={`inline-flex items-center gap-1 font-medium text-harvest hover:underline ${link}`}
								>
									Sell your harvest{" "}
									<ArrowUpRight aria-hidden className="size-4" />
								</Link>
							</li>
						</ul>
					</nav>
					<nav aria-label="Crop categories">
						<h2 className={heading}>Crops</h2>
						<ul className="space-y-2">
							{CROP_CATEGORIES.map((category) => (
								<li key={category}>
									<Link
										href={{ pathname: "/batches", query: { category } }}
										className={link}
									>
										{category}
									</Link>
								</li>
							))}
						</ul>
					</nav>
					<section className="col-span-2 lg:col-span-1">
						<h2 className={heading}>Contact</h2>
						<address className="space-y-3 not-italic">
							{contacts.map(({ icon: Icon, label, href }) => (
								<a
									key={href}
									href={href}
									className={`flex w-fit items-start gap-3 ${link}`}
								>
									<Icon
										aria-hidden
										className="mt-1 size-4 shrink-0 text-harvest"
									/>
									{label}
								</a>
							))}
						</address>
						<p className="mt-3 flex items-start gap-3">
							<Clock3
								aria-hidden
								className="mt-1 size-4 shrink-0 text-harvest"
							/>
							Every day, 9 am to 8 pm
						</p>
					</section>
				</div>
				<p className="border-t border-white/15 py-5 text-xs leading-5 text-white/75">
					&copy; {new Date().getFullYear()} KrishiHaat. All rights reserved.
				</p>
			</div>
		</footer>
	);
}
