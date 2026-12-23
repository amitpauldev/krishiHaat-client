"use client";

import {
	ArrowDownWideNarrow,
	MapPin,
	Search,
	Tags,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { CROP_CATEGORIES } from "@/features/admin-dashboard/manage-crops/crop-constants";

export type BatchSortOption =
	| "newest"
	| "price-low"
	| "price-high"
	| "harvest-soon";

export function BatchFilterBar({
	search,
	category,
	district,
	sort,
	districts,
	onSearchChange,
	onCategoryChange,
	onDistrictChange,
	onSortChange,
	onClearFilters,
	hasActiveFilters,
}: {
	search: string;
	category: string;
	district: string;
	sort: BatchSortOption;
	districts: string[];
	onSearchChange: (value: string) => void;
	onCategoryChange: (value: string) => void;
	onDistrictChange: (value: string) => void;
	onSortChange: (value: BatchSortOption) => void;
	onClearFilters: () => void;
	hasActiveFilters: boolean;
}) {
	return (
		<div className="rounded-3xl border border-[#dce4d0] bg-white p-4 shadow-sm shadow-brand/5 sm:p-5">
			<div className="mb-4 flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2 className="text-sm font-semibold text-foreground">
						Find a harvest
					</h2>
					<p className="mt-0.5 text-xs text-muted-foreground">
						Search and filter batches by crop, location, or price.
					</p>
				</div>
				{hasActiveFilters ? (
					<Button
						type="button"
						variant="ghost"
						size="sm"
						onClick={onClearFilters}
						className="h-8 rounded-full px-3 text-xs font-semibold text-brand hover:bg-secondary"
					>
						Clear filters
					</Button>
				) : null}
			</div>

			<div className="space-y-3">
				<label className="block space-y-1.5">
					<span className="block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
						Search
					</span>
					<span className="relative block">
						<Search
							className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
							aria-hidden="true"
						/>
						<Input
							type="search"
							value={search}
							onChange={(event) => onSearchChange(event.target.value)}
							placeholder="Batch or crop name"
							aria-label="Search by batch or crop name"
							className="h-11 w-full rounded-xl border-[#dce4d0] bg-white pl-10 text-sm shadow-none placeholder:text-muted-foreground/80 focus-visible:border-brand focus-visible:ring-brand/20"
						/>
					</span>
				</label>

				<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					<div className="rounded-2xl border border-[#e7ecdf] bg-gradient-to-br from-white to-[#f7f9f3] p-3 transition-colors hover:border-brand/25">
						<div className="flex items-center gap-2.5">
							<span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#eaf1dc] text-brand">
								<Tags className="size-4" aria-hidden="true" />
							</span>
							<span className="min-w-0">
								<span className="block text-xs font-semibold text-foreground">
									Category
								</span>
								<span className="block truncate text-[10px] text-muted-foreground">
									Explore produce types
								</span>
							</span>
						</div>
						<Select
							value={category}
							onValueChange={(value) => onCategoryChange(value ?? "all")}
						>
							<SelectTrigger
								aria-label="Filter by crop category"
								className="mt-3 h-10 w-full rounded-xl border-[#e2e8dd] bg-white px-3 text-xs shadow-sm shadow-brand/5 focus-visible:border-brand focus-visible:ring-brand/20"
							>
								<SelectValue placeholder="All categories" />
							</SelectTrigger>
							<SelectContent className="max-h-72 rounded-xl">
								<SelectItem value="all" className="rounded-lg py-2 pl-3">
									All categories
								</SelectItem>
								{CROP_CATEGORIES.map((item) => (
									<SelectItem
										key={item}
										value={item}
										className="rounded-lg py-2 pl-3"
									>
										{item}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					<div className="rounded-2xl border border-[#e7ecdf] bg-gradient-to-br from-white to-[#f7f9f3] p-3 transition-colors hover:border-brand/25">
						<div className="flex items-center gap-2.5">
							<span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#eaf1dc] text-brand">
								<MapPin className="size-4" aria-hidden="true" />
							</span>
							<span className="min-w-0">
								<span className="block text-xs font-semibold text-foreground">
									District
								</span>
								<span className="block truncate text-[10px] text-muted-foreground">
									Find nearby harvests
								</span>
							</span>
						</div>
						<Select
							value={district}
							onValueChange={(value) => onDistrictChange(value ?? "all")}
						>
							<SelectTrigger
								aria-label="Filter by district"
								className="mt-3 h-10 w-full rounded-xl border-[#e2e8dd] bg-white px-3 text-xs shadow-sm shadow-brand/5 focus-visible:border-brand focus-visible:ring-brand/20"
							>
								<SelectValue placeholder="All districts" />
							</SelectTrigger>
							<SelectContent className="max-h-72 rounded-xl">
								<SelectItem value="all" className="rounded-lg py-2 pl-3">
									All districts
								</SelectItem>
								{districts.map((item) => (
									<SelectItem
										key={item}
										value={item}
										className="rounded-lg py-2 pl-3"
									>
										{item}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					<div className="rounded-2xl border border-[#e7ecdf] bg-gradient-to-br from-white to-[#f7f9f3] p-3 transition-colors hover:border-brand/25">
						<div className="flex items-center gap-2.5">
							<span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#eaf1dc] text-brand">
								<ArrowDownWideNarrow className="size-4" aria-hidden="true" />
							</span>
							<span className="min-w-0">
								<span className="block text-xs font-semibold text-foreground">
									Sort by
								</span>
								<span className="block truncate text-[10px] text-muted-foreground">
									Order your results
								</span>
							</span>
						</div>
						<Select
							value={sort}
							onValueChange={(value) => {
								if (
									value === "newest" ||
									value === "price-low" ||
									value === "price-high" ||
									value === "harvest-soon"
								) {
									onSortChange(value);
								}
							}}
						>
							<SelectTrigger
								aria-label="Sort batches"
								className="mt-3 h-10 w-full rounded-xl border-[#e2e8dd] bg-white px-3 text-xs shadow-sm shadow-brand/5 focus-visible:border-brand focus-visible:ring-brand/20"
							>
								<SelectValue />
							</SelectTrigger>
							<SelectContent className="max-h-72 rounded-xl">
								<SelectItem value="newest" className="rounded-lg py-2 pl-3">
									Newest first
								</SelectItem>
								<SelectItem value="price-low" className="rounded-lg py-2 pl-3">
									Price: low to high
								</SelectItem>
								<SelectItem value="price-high" className="rounded-lg py-2 pl-3">
									Price: high to low
								</SelectItem>
								<SelectItem
									value="harvest-soon"
									className="rounded-lg py-2 pl-3"
								>
									Harvest date: soonest
								</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</div>
			</div>
		</div>
	);
}
