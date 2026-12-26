import { BatchBrowser } from "@/features/batches/components/batch-browser";

import { CROP_CATEGORIES } from "@/features/admin-dashboard/manage-crops/crop-constants";

export default async function BatchesPage({
	searchParams,
}: PageProps<"/batches">) {
	const { category } = await searchParams;
	const selected = CROP_CATEGORIES.find((item) => item === category) ?? "all";
	return <BatchBrowser key={selected} initialCategory={selected} />;
}
