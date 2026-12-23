"use client";

import Link from "next/link";
import { LoaderCircle, Package, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Batch } from "@/features/batches";
import { BatchConfirmDialog } from "./batch-confirm-dialog";
import { BatchStatusFilters, type BatchFilter } from "./batch-status-filters";
import { BatchesTable } from "./batches-table";
import { EditBatchDialog } from "./edit-batch-dialog";
import type { BatchConfirmation } from "./my-batches.types";

export function MyBatchesContent({
	batches,
	filter,
	counts,
	isLoading,
	loadError,
	pendingBatchId,
	editingBatch,
	confirmAction,
	confirmError,
	isCheckingOrders,
	isConfirming,
	onFilterChange,
	onRetry,
	onViewOrders,
	onDispatch,
	onDeliver,
	onEdit,
	onCancel,
	onDelete,
	onEditOpenChange,
	onBatchUpdated,
	onConfirmOpenChange,
	onConfirm,
}: {
	batches: Batch[];
	filter: BatchFilter;
	counts: Record<BatchFilter, number>;
	isLoading: boolean;
	loadError: string | null;
	pendingBatchId: string | null;
	editingBatch: Batch | null;
	confirmAction: BatchConfirmation | null;
	confirmError: string | null;
	isCheckingOrders: boolean;
	isConfirming: boolean;
	onFilterChange: (filter: BatchFilter) => void;
	onRetry: () => void;
	onViewOrders: (batch: Batch) => void;
	onDispatch: (batch: Batch) => void;
	onDeliver: (batch: Batch) => void;
	onEdit: (batch: Batch) => void;
	onCancel: (batch: Batch) => void;
	onDelete: (batch: Batch) => void;
	onEditOpenChange: (open: boolean) => void;
	onBatchUpdated: (batch: Batch) => void;
	onConfirmOpenChange: (open: boolean) => void;
	onConfirm: () => void;
}) {
	return (
		<section className="mx-auto w-full max-w-7xl">
			<div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
				<div>
					<p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">
						Harvest management
					</p>
					<h1 className="mt-1 font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">
						My batches
					</h1>
					<p className="mt-2 text-sm text-muted-foreground">
						Edit open batches, move them forward, or cancel a failed harvest.
					</p>
				</div>
				<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
					<BatchStatusFilters
						value={filter}
						counts={counts}
						onChange={onFilterChange}
					/>
					<Button
						render={<Link href="/dashboard/operator/add-batch" />}
						nativeButton={false}
						className="h-10 rounded-full bg-harvest px-5 font-semibold text-foreground shadow-sm hover:bg-harvest/85"
					>
						<Plus className="size-4" aria-hidden="true" />
						Add a batch
					</Button>
				</div>
			</div>

			{loadError ? (
				<div
					role="alert"
					className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
				>
					<span>{loadError}</span>
					<Button
						type="button"
						variant="outline"
						size="sm"
						onClick={onRetry}
						className="rounded-full"
					>
						Try again
					</Button>
				</div>
			) : null}

			<div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-brand/5">
				{isLoading ? (
					<div className="flex min-h-64 items-center justify-center gap-2 text-sm text-muted-foreground">
						<LoaderCircle
							className="size-5 animate-spin text-brand"
							aria-hidden="true"
						/>
						Loading batches...
					</div>
				) : batches.length === 0 ? (
					<div className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
						<div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
							<Package className="size-7" aria-hidden="true" />
						</div>
						<h2 className="mt-4 text-lg font-semibold text-foreground">
							{filter === "all" ? "No batches yet" : `No ${filter} batches`}
						</h2>
						<p className="mt-1 max-w-md text-sm text-muted-foreground">
							{filter === "all"
								? "Create a batch to share your harvest with buyers."
								: "Batches in this status will appear here."}
						</p>
						{filter === "all" ? (
							<Button
								render={<Link href="/dashboard/operator/add-batch" />}
								className="mt-5 rounded-full bg-brand px-5 text-white hover:bg-brand-light"
							>
								<Plus className="size-4" aria-hidden="true" />
								Create a batch
							</Button>
						) : null}
					</div>
				) : (
					<BatchesTable
						batches={batches}
						pendingBatchId={pendingBatchId}
						onViewOrders={onViewOrders}
						onDispatch={onDispatch}
						onDeliver={onDeliver}
						onEdit={onEdit}
						onCancel={onCancel}
						onDelete={onDelete}
					/>
				)}
			</div>

			{editingBatch ? (
				<EditBatchDialog
					key={editingBatch._id}
					batch={editingBatch}
					onOpenChange={onEditOpenChange}
					onUpdated={onBatchUpdated}
				/>
			) : null}

			<BatchConfirmDialog
				action={confirmAction?.type ?? null}
				title={confirmAction?.batch.title ?? ""}
				deleteBlocked={confirmAction?.deleteBlocked !== false}
				error={confirmError}
				isCheckingOrders={isCheckingOrders}
				isConfirming={isConfirming}
				onOpenChange={onConfirmOpenChange}
				onConfirm={onConfirm}
			/>
		</section>
	);
}
