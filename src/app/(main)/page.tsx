import FarmerRegistrationCta from "@/components/shared/home/farmer-registration-cta";
import FloatingAiButton from "@/components/shared/home/harvest-assistant/floating-ai-button";
import HarvestAssistantSection from "@/components/shared/home/harvest-assistant/harvest-assistant-section";
import WhyBuyFromFarmers from "@/components/shared/home/why-buy-from-farmers/why-buy-from-farmers";
import CropsInSeason from "@/components/shared/home/crops-in-season/crops-in-season";
import HeroSection from "@/components/shared/home/hero-components/hero-section";
import { HowItWorks } from "@/components/shared/home/how-it-works/how-it-works";
import { OpenHarvestBatches } from "@/components/shared/home/open-harvest-batches/open-harvest-batches";

export default function Home() {
	return (
		<div>
			<HeroSection />
			<OpenHarvestBatches />
			<HowItWorks />
			<CropsInSeason />
			<WhyBuyFromFarmers />
			<HarvestAssistantSection />
			<FarmerRegistrationCta />
			<FloatingAiButton />
		</div>
	);
}
