import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Farmland } from "./farmland";

export function AboutHero() {
	return (
		<section className="overflow-hidden border-b bg-[#edf3e4]">
			<div className="relative mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:py-16">
				<div className="relative z-10 max-w-xl lg:w-1/2">
					<p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-brand uppercase">
						<Sprout aria-hidden className="size-5" /> About KrishiHaat
					</p>
					<h1 className="mt-4 font-heading text-4xl leading-[1.06] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
						From the field <br />
						to <span className="text-brand">your home</span>
					</h1>
					<p className="mt-5 max-w-lg leading-7 text-muted-foreground sm:text-lg">
						KrishiHaat connects buyers across Bangladesh with verified farmer
						groups. You can reserve fresh produce before harvest, and farmers
						know how much they’ve sold before they pick it.
					</p>
					<div className="mt-7 flex flex-wrap gap-3">
						<Button
							render={<Link href="/batches" />}
							nativeButton={false}
							className="h-11 rounded-full bg-harvest px-5 font-semibold text-foreground hover:bg-harvest/85"
						>
							Browse harvests <ArrowRight />
						</Button>
						<Button
							render={<Link href="/register" />}
							nativeButton={false}
							variant="outline"
							className="h-11 rounded-full border-brand/20 bg-white/80 px-5 font-semibold text-brand"
						>
							Create an account
						</Button>
					</div>
				</div>
				<Farmland />
			</div>
		</section>
	);
}
