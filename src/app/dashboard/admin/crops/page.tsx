import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { CropsManager } from "@/features/admin-dashboard/manage-crops";
import { CropsLoadError } from "@/features/admin-dashboard/manage-crops/crops-load-error";
import { getAllCrops, type Crop } from "@/features/crops";

export const metadata: Metadata = {
	title: "Manage Crops",
};

const AdminCropsPage = async () => {
	let crops: Crop[] = [];
	let loadError: string | null = null;

	try {
		const result = await getAllCrops();
		crops = result.data;
	} catch (error) {
		unstable_rethrow(error);
		console.error("Failed to load crops:", error);
		loadError =
			error instanceof Error
				? error.message
				: "Please check your connection and try again.";
	}

	if (loadError) {
		return <CropsLoadError message={loadError} />;
	}

	return <CropsManager initialCrops={crops} />;
};

export default AdminCropsPage;
