"use client";

import { useEffect, useMemo, useState } from "react";
import { LoaderCircle, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAllBatches, type Batch } from "@/features/batches";
import { BatchCard } from "./batch-card";
import { BatchFilterBar, type BatchSortOption } from "./batch-filter-bar";

export function BatchBrowser({ initialCategory = "all" }: { initialCategory?: string }) {
	const [batches, setBatches] = useState<Batch[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [reloadIndex, setReloadIndex] = useState(0);
	const [search, setSearch] = useState("");
	const [category, setCategory] = useState(initialCategory);
	const [district, setDistrict] = useState("all");
	const [sort, setSort] = useState<BatchSortOption>("newest");

	useEffect(() => {
		let isCurrent = true;

		async function loadBatches() {
			setIsLoading(true);
			setError(null);
			try {
				const result = await getAllBatches();
				if (isCurrent) setBatches(result.data);
			} catch (caughtError) {
				if (isCurrent) {
					setError(
						caughtError instanceof Error
							? caughtError.message
							: "Unable to load batches.",
					);
				}
			} finally {
				if (isCurrent) setIsLoading(false);
			}
		}

		void loadBatches();
		return () => {
			isCurrent = false;
		};
	}, [reloadIndex]);

	const districts = useMemo(
		() =>
			[...new Set(batches.map((batch) => batch.district).filter(Boolean))].sort(
				(first, second) => first.localeCompare(second),
			),
		[batches],
	);

	const visibleBatches = useMemo(() => {
		const searchText = search.trim().toLocaleLowerCase();
		const matchingBatches = batches.filter((batch) => {
			const matchesSearch =
				!searchText ||
				batch.title.toLocaleLowerCase().includes(searchText) ||
				batch.cropName.toLocaleLowerCase().includes(searchText);
			const matchesCategory = category === "all" || batch.category === category;
			const matchesDistrict = district === "all" || batch.district === district;
			return matchesSearch && matchesCategory && matchesDistrict;
		});

		return matchingBatches.sort((first, second) => {
			switch (sort) {
				case "price-low":
					return first.pricePerKg - second.pricePerKg;
				case "price-high":
					return second.pricePerKg - first.pricePerKg;
				case "harvest-soon":
					return (
						new Date(first.harvestDate).getTime() -
						new Date(second.harvestDate).getTime()
					);
				default:
					return (
						new Date(second.createdAt).getTime() -
						new Date(first.createdAt).getTime()
					);
			}
		});
	}, [batches, category, district, search, sort]);

	return (
		<main className="min-h-full bg-[#f4f6ed]">
			<div className="mx-auto w-full max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-10">
				<header className="mb-7">
					<p className="text-xs font-bold tracking-[0.17em] text-brand uppercase">
						Fresh from local farms
					</p>
					<h1 className="mt-1 font-heading text-4xl leading-tight font-semibold tracking-tight text-foreground sm:text-5xl">
						Harvest batches
					</h1>
					<p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
						Every open batch from verified farmer groups. Book your kg before it
						sells out.
					</p>
				</header>

				<BatchFilterBar
					search={search}
					category={category}
					district={district}
					sort={sort}
					districts={districts}
					onSearchChange={setSearch}
					onCategoryChange={setCategory}
					onDistrictChange={setDistrict}
					onSortChange={setSort}
					hasActiveFilters={
						Boolean(search.trim()) ||
						category !== "all" ||
						district !== "all" ||
						sort !== "newest"
					}
					onClearFilters={() => {
						setSearch("");
						setCategory("all");
						setDistrict("all");
						setSort("newest");
					}}
				/>

				<div className="mt-8 mb-4 flex items-center justify-between">
					<p className="text-sm text-muted-foreground" aria-live="polite">
						{isLoading
							? "Loading open batches..."
							: `${visibleBatches.length} open ${
									visibleBatches.length === 1 ? "batch" : "batches"
								}`}
					</p>
					{!isLoading && batches.length > 0 ? (
						<p className="hidden text-xs text-muted-foreground sm:block">
							{batches.length} total available
						</p>
					) : null}
				</div>

				{error ? (
					<div
						role="alert"
						className="rounded-2xl border border-destructive/20 bg-white px-5 py-6 text-center"
					>
						<p className="text-sm text-destructive">{error}</p>
						<Button
							type="button"
							variant="outline"
							onClick={() => setReloadIndex((current) => current + 1)}
							className="mt-4 rounded-full border-border"
						>
							Try again
						</Button>
					</div>
				) : isLoading ? (
					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{[0, 1, 2].map((item) => (
							<div
								key={item}
								className="overflow-hidden rounded-3xl border border-border bg-white"
							>
								<div className="aspect-[1.65] animate-pulse bg-secondary" />
								<div className="space-y-3 p-5">
									<div className="h-5 w-3/4 animate-pulse rounded bg-secondary" />
									<div className="h-4 w-1/2 animate-pulse rounded bg-secondary" />
									<div className="h-2 animate-pulse rounded-full bg-secondary" />
								</div>
							</div>
						))}
						<span className="sr-only">
							<LoaderCircle className="animate-spin" />
							Loading batches...
						</span>
					</div>
				) : visibleBatches.length > 0 ? (
					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{visibleBatches.map((batch) => (
							<BatchCard key={batch._id} batch={batch} />
						))}
					</div>
				) : (
					<div className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-border bg-white px-6 text-center">
						<div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
							<SearchX className="size-7" aria-hidden="true" />
						</div>
						<h2 className="mt-4 font-heading text-xl font-semibold text-foreground">
							No matching batches
						</h2>
						<p className="mt-2 max-w-md text-sm text-muted-foreground">
							Try a different search or clear one of the filters to see more
							harvests.
						</p>
						<Button
							type="button"
							variant="outline"
							onClick={() => {
								setSearch("");
								setCategory("all");
								setDistrict("all");
							}}
							className="mt-5 rounded-full border-border"
						>
							Clear filters
						</Button>
					</div>
				)}
			</div>
		</main>
	);
}
