"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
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
	categories,
	districts,
	onSearchChange,
	onCategoryChange,
	onDistrictChange,
	onSortChange,
}: {
	search: string;
	category: string;
	district: string;
	sort: BatchSortOption;
	categories: string[];
	districts: string[];
	onSearchChange: (value: string) => void;
	onCategoryChange: (value: string) => void;
	onDistrictChange: (value: string) => void;
	onSortChange: (value: BatchSortOption) => void;
}) {
	return (
		<div className="grid gap-2.5 rounded-3xl border border-[#dce4d0] bg-white p-2.5 shadow-sm shadow-brand/5 sm:grid-cols-2 lg:grid-cols-[minmax(240px,1.8fr)_minmax(155px,0.9fr)_minmax(155px,0.9fr)_minmax(175px,0.9fr)]">
			<div className="relative">
				<Search
					className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
					aria-hidden="true"
				/>
				<Input
					type="search"
					value={search}
					onChange={(event) => onSearchChange(event.target.value)}
					placeholder="Search by batch or crop name"
					aria-label="Search by batch or crop name"
					className="h-11 rounded-xl border-[#dce4d0] bg-white pl-10 text-sm shadow-none placeholder:text-muted-foreground/80 focus-visible:border-brand focus-visible:ring-brand/20"
				/>
			</div>

			<Select value={category} onValueChange={(value) => onCategoryChange(value ?? "all")}>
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
					{categories.map((item) => (
						<SelectItem key={item} value={item} className="rounded-lg py-2 pl-3">
							{item}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			<Select value={district} onValueChange={(value) => onDistrictChange(value ?? "all")}>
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
						<SelectItem key={item} value={item} className="rounded-lg py-2 pl-3">
							{item}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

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
	);
}
