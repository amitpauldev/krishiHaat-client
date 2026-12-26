import HeroSection from "@/components/shared/home/hero-components/hero-section";
import { HowItWorks } from "@/components/shared/home/how-it-works/how-it-works";
import { OpenHarvestBatches } from "@/components/shared/home/open-harvest-batches/open-harvest-batches";

export default function Home() {
	return (
		<div>
			<HeroSection />
			<OpenHarvestBatches />
			<HowItWorks />
		</div>
	);
}
