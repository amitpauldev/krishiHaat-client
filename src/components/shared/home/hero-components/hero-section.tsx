import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HeroEntrance } from "./hero-entrance";

export default function HeroSection() {
	return (
		<section
			aria-labelledby="home-hero-title"
			className="isolate overflow-hidden bg-white text-[#172f21]"
		>
			<div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-y-5 px-4 py-10 sm:px-6 md:min-h-[32rem] md:grid-cols-[1fr_1.05fr] md:content-center md:gap-y-6 md:py-16 lg:min-h-[38rem] lg:px-8">
				<h1
					id="home-hero-title"
					className="col-span-2 max-w-[13ch] font-heading text-[clamp(2.9rem,7.4vw,6.4rem)] leading-[0.98] font-semibold tracking-[-0.045em] md:col-span-1 md:col-start-1"
				>
					Pre-order your harvest{" "}
					<em className="font-medium text-brand">straight from the farm.</em>
				</h1>
				<p className="col-start-1 row-start-2 max-w-md text-sm leading-relaxed text-[#4b5d50] sm:text-base lg:text-lg">
					Choose a harvest from a verified farmer group in Bangladesh. Reserve
					the kilos you need before picking day.
				</p>
				<HeroEntrance>
					<Image
						src="/images/home/Smiling-Farmer-with-Fresh-Harves-Basket.png"
						alt="Woven bamboo basket filled with mangoes, eggplants, tomatoes, and mustard greens"
						width={1200}
						height={800}
						preload
						sizes="(max-width: 1279px) 50vw, 620px"
						className="relative z-10 h-auto w-full drop-shadow-[0_12px_8px_rgba(55,65,29,0.12)]"
					/>
				</HeroEntrance>
				<div className="col-span-2 row-start-3 grid grid-cols-2 gap-2 sm:flex sm:gap-3 md:col-span-1">
					<Link
						href="/batches"
						className={cn(
							buttonVariants(),
							"h-12 min-w-0 rounded-full bg-harvest px-1 text-[#192b1b] hover:bg-[#f2b34a] sm:px-6",
						)}
					>
						Browse Harvests{" "}
						<ArrowRight className="hidden min-[380px]:block" aria-hidden />
					</Link>
					<Link
						href="/about"
						className={cn(
							buttonVariants({ variant: "outline" }),
							"h-12 min-w-0 rounded-full border-brand/45 bg-white px-1 text-brand hover:bg-secondary sm:px-6",
						)}
					>
						About KrishiHaat{" "}
					</Link>
				</div>
			</div>
		</section>
	);
}
