"use client";

import { Search } from "lucide-react";
import { CROP_CATEGORIES } from "@/features/admin-dashboard/manage-crops/crop-constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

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

			<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(240px,1.8fr)_minmax(155px,0.9fr)_minmax(155px,0.9fr)_minmax(175px,0.9fr)]">
				<label className="space-y-1.5">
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
							className="h-11 rounded-xl border-[#dce4d0] bg-white pl-10 text-sm shadow-none placeholder:text-muted-foreground/80 focus-visible:border-brand focus-visible:ring-brand/20"
						/>
					</span>
				</label>

				<div className="space-y-1.5">
					<span className="block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
						Category
					</span>
					<Select
						value={category}
						onValueChange={(value) => onCategoryChange(value ?? "all")}
					>
						<SelectTrigger
							aria-label="Filter by crop category"
							className="h-11 w-full rounded-xl border-[#dce4d0] bg-white px-3.5 text-sm shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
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

				<div className="space-y-1.5">
					<span className="block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
						District
					</span>
					<Select
						value={district}
						onValueChange={(value) => onDistrictChange(value ?? "all")}
					>
						<SelectTrigger
							aria-label="Filter by district"
							className="h-11 w-full rounded-xl border-[#dce4d0] bg-white px-3.5 text-sm shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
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

				<div className="space-y-1.5">
					<span className="block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
						Sort by
					</span>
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
							className="h-11 w-full rounded-xl border-[#dce4d0] bg-white px-3.5 text-sm shadow-none focus-visible:border-brand focus-visible:ring-brand/20"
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
							<SelectItem value="harvest-soon" className="rounded-lg py-2 pl-3">
								Harvest date: soonest
							</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</div>
		</div>
	);
}
