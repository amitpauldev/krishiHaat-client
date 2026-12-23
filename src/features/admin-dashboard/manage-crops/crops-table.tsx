"use client";

import { LoaderCircle } from "lucide-react";
import type { Crop } from "@/features/crops";
import { Button } from "@/components/ui/button";
import { CropStatusBadge } from "./crop-status-badge";
import { CropThumbnail } from "./crop-thumbnail";

type CropsTableProps = {
	crops: Crop[];
	togglingIds: Set<string>;
	onEdit: (crop: Crop) => void;
	onToggleStatus: (crop: Crop) => void;
	onDelete: (crop: Crop) => void;
};

type CropActionsProps = {
	crop: Crop;
	isToggling: boolean;
	onEdit: (crop: Crop) => void;
	onToggleStatus: (crop: Crop) => void;
	onDelete: (crop: Crop) => void;
};

function CropActions({
	crop,
	isToggling,
	onEdit,
	onToggleStatus,
	onDelete,
}: CropActionsProps) {
	return (
		<div className="flex flex-wrap items-center gap-2">
			<Button
				type="button"
				variant="secondary"
				onClick={() => onEdit(crop)}
				className="h-9 rounded-full bg-secondary px-4 text-sm font-semibold text-brand hover:bg-accent"
			>
				Edit
			</Button>
			<Button
				type="button"
				variant="outline"
				disabled={isToggling}
				aria-busy={isToggling}
				onClick={() => onToggleStatus(crop)}
				className="h-9 min-w-28 rounded-full border-border bg-background px-4 text-sm font-semibold text-foreground hover:bg-secondary"
			>
				{isToggling ? (
					<LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
				) : null}
				{crop.isActive ? "Deactivate" : "Activate"}
			</Button>
			<Button
				type="button"
				variant="ghost"
				onClick={() => onDelete(crop)}
				className="h-9 rounded-full px-3 text-sm font-semibold text-destructive hover:bg-destructive/10 hover:text-destructive"
			>
				Delete
			</Button>
		</div>
	);
}

export function CropsTable({
	crops,
	togglingIds,
	onEdit,
	onToggleStatus,
	onDelete,
}: CropsTableProps) {
	return (
		<>
			<div className="hidden overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-brand/5 xl:block">
				<table className="w-full table-fixed border-collapse text-left">
					<thead className="bg-secondary/60 text-xs font-semibold tracking-wide text-muted-foreground">
						<tr>
							<th scope="col" className="w-[34%] px-6 py-4">
								Crop
							</th>
							<th scope="col" className="w-[12%] px-4 py-4">
								Category
							</th>
							<th scope="col" className="w-[15%] px-4 py-4">
								Season
							</th>
							<th scope="col" className="w-[10%] px-4 py-4">
								Status
							</th>
							<th scope="col" className="w-[29%] px-6 py-4">
								Actions
							</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-border/80">
						{crops.map((crop) => {
							const isToggling = togglingIds.has(crop._id);

							return (
								<tr
									key={crop._id}
									className="align-middle transition-colors hover:bg-secondary/20"
								>
									<td className="px-6 py-5">
										<div className="flex items-center gap-4">
											<CropThumbnail
												src={crop.image}
												alt={crop.name}
												className="size-16"
											/>
											<div className="min-w-0">
												<p className="truncate text-[15px] font-bold text-foreground">
													{crop.name}
												</p>
												<p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
													{crop.description || "No description added."}
												</p>
											</div>
										</div>
									</td>
									<td className="px-4 py-5 text-sm text-foreground">
										{crop.category}
									</td>
									<td className="px-4 py-5 text-sm text-foreground">
										{crop.season}
									</td>
									<td className="px-4 py-5">
										<CropStatusBadge isActive={crop.isActive} />
									</td>
									<td className="px-6 py-5">
										<CropActions
											crop={crop}
											isToggling={isToggling}
											onEdit={onEdit}
											onToggleStatus={onToggleStatus}
											onDelete={onDelete}
										/>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>

			<ul className="space-y-4 xl:hidden">
				{crops.map((crop) => {
					const isToggling = togglingIds.has(crop._id);

					return (
						<li
							key={crop._id}
							className="rounded-3xl border border-border bg-card p-4 shadow-sm shadow-brand/5 sm:p-5"
						>
							<div className="flex items-start gap-4">
								<CropThumbnail
									src={crop.image}
									alt={crop.name}
									className="size-16"
								/>
								<div className="min-w-0 flex-1">
									<div className="flex items-start justify-between gap-3">
										<p className="text-base font-bold text-foreground">
											{crop.name}
										</p>
										<CropStatusBadge isActive={crop.isActive} />
									</div>
									<p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
										{crop.description || "No description added."}
									</p>
								</div>
							</div>

							<dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-secondary/40 px-4 py-3 text-sm">
								<div>
									<dt className="text-xs text-muted-foreground">Category</dt>
									<dd className="mt-0.5 font-medium text-foreground">
										{crop.category}
									</dd>
								</div>
								<div>
									<dt className="text-xs text-muted-foreground">Season</dt>
									<dd className="mt-0.5 font-medium text-foreground">
										{crop.season}
									</dd>
								</div>
							</dl>

							<div className="mt-4 border-t border-border/70 pt-4">
								<CropActions
									crop={crop}
									isToggling={isToggling}
									onEdit={onEdit}
									onToggleStatus={onToggleStatus}
									onDelete={onDelete}
								/>
							</div>
						</li>
					);
				})}
			</ul>
		</>
	);
}
