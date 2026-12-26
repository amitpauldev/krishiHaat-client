import HeroSection from "@/components/shared/home/hero-components/hero-section";
import { OpenHarvestBatches } from "@/components/shared/home/open-harvest-batches/open-harvest-batches";

export default function Home() {
	return (
		<div>
			<HeroSection />
			<OpenHarvestBatches />
		</div>
	);
}
