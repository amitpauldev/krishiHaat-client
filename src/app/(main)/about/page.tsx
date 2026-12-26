import { AboutHero } from "@/components/shared/about/about-hero";
import { HarvestJourney } from "@/components/shared/about/harvest-journey";
import { Community } from "@/components/shared/about/community";

export const metadata = {
	title: "About",
	description:
		"Learn how buyers in Bangladesh pre-order fresh produce from verified farmer groups on KrishiHaat.",
};

export default function AboutPage() {
	return (
		<>
			<AboutHero />
			<div className="mx-auto w-full max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:space-y-20 lg:px-8 lg:py-16">
				<HarvestJourney />
				<Community />
			</div>
		</>
	);
}
