import type { Batch } from "@/features/batches/types/batch.types";

function normalize(name: string) {
	return name?.trim().toLowerCase().replace(/\s+/g, " ");
}

export function marketStats(batches: Batch[]) {
	const farms = new Set<string>();
	const districts = new Set<string>();
	let count = 0;
	let weight = 0;
	for (const batch of batches) {
		if (batch.status !== "open" || !(batch.availableKg > 0)) continue;
		const district = normalize(batch.district);
		const farm = normalize(batch.farmName);
		if (district) districts.add(district);
		if (farm) farms.add(JSON.stringify([farm, district]));
		count++;
		weight += batch.availableKg;
	}
	return { farms: farms.size, districts: districts.size, count, weight };
}
