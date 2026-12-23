"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
	deleteBatch,
	getAllBatches,
	getBatchOrders,
	updateBatchStatus,
	type Batch,
	type BatchStatus,
} from "@/features/batches";
import { authClient } from "@/lib/authentication/auth-client";
import type { BatchFilter } from "./batch-status-filters";
import type { BatchConfirmation } from "./my-batches.types";

const STATUSES: BatchStatus[] = [
	"open",
	"dispatched",
	"delivered",
	"cancelled",
];

export function useMyBatches(operatorEmail?: string) {
	const [batches, setBatches] = useState<Batch[]>([]);
	const [filter, setFilter] = useState<BatchFilter>("all");
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState<string | null>(null);
	const [reloadIndex, setReloadIndex] = useState(0);
	const [pendingBatchId, setPendingBatchId] = useState<string | null>(null);
	const [editingBatch, setEditingBatch] = useState<Batch | null>(null);
	const [confirmAction, setConfirmAction] = useState<BatchConfirmation | null>(null);
	const [confirmError, setConfirmError] = useState<string | null>(null);
	const [isCheckingOrders, setIsCheckingOrders] = useState(false);
	const [isConfirming, setIsConfirming] = useState(false);

	useEffect(() => {
		if (!operatorEmail) return;
		let isCurrent = true;

		async function loadBatches() {
			setIsLoading(true);
			setLoadError(null);
			try {
				const results = await Promise.all(
					STATUSES.map((status) => getAllBatches({ status })),
				);
				if (!isCurrent) return;

				const ownBatches = new Map<string, Batch>();
				for (const result of results) {
					for (const batch of result.data) {
						if (batch.operatorEmail.trim().toLowerCase() === operatorEmail) {
							ownBatches.set(batch._id, batch);
						}
					}
				}
				setBatches(
					[...ownBatches.values()].sort(
						(first, second) =>
							new Date(second.createdAt).getTime() -
							new Date(first.createdAt).getTime(),
					),
				);
			} catch (error) {
				if (isCurrent) {
					setLoadError(
						error instanceof Error
							? error.message
							: "Unable to load your batches.",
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
	}, [operatorEmail, reloadIndex]);

	const counts: Record<BatchFilter, number> = {
		all: batches.length,
		open: batches.filter((batch) => batch.status === "open").length,
		dispatched: batches.filter((batch) => batch.status === "dispatched").length,
		delivered: batches.filter((batch) => batch.status === "delivered").length,
		cancelled: batches.filter((batch) => batch.status === "cancelled").length,
	};
	const visibleBatches =
		filter === "all" ? batches : batches.filter((batch) => batch.status === filter);

	const handleStatusChange = async (
		batch: Batch,
		status: "dispatched" | "delivered",
	) => {
		if (pendingBatchId) return;
		setPendingBatchId(batch._id);
		try {
			const { data, error } = await authClient.token();
			if (error || !data?.token) {
				throw new Error(
					error?.message || "Your session has expired. Please sign in again.",
				);
			}
			const result = await updateBatchStatus(batch._id, status, data.token);
			setBatches((current) =>
				current.map((item) => (item._id === batch._id ? result.data : item)),
			);
			toast.success(result.message);
		} catch (error) {
			toast.error("Unable to update batch status", {
				description:
					error instanceof Error
						? error.message
						: "Please check your connection and try again.",
			});
		} finally {
			setPendingBatchId(null);
		}
	};

	const prepareDelete = async (batch: Batch) => {
		if (pendingBatchId || isCheckingOrders || isConfirming) return;
		setConfirmError(null);
		setConfirmAction({ type: "delete", batch, deleteBlocked: null });
		setIsCheckingOrders(true);
		try {
			const { data, error } = await authClient.token();
			if (error || !data?.token) {
				throw new Error(
					error?.message || "Your session has expired. Please sign in again.",
				);
			}
			const result = await getBatchOrders(batch._id, data.token);
			const protectedStatuses = new Set([
				"confirmed",
				"dispatched",
				"delivered",
			]);
			const hasProtectedOrders = result.data.some(
				(order) =>
					typeof order.status === "string" &&
					protectedStatuses.has(order.status),
			);
			setConfirmAction({
				type: "delete",
				batch,
				deleteBlocked: hasProtectedOrders,
			});
			if (hasProtectedOrders) {
				setConfirmError(
					"This batch has confirmed orders and cannot be deleted; cancel it instead.",
				);
			}
		} catch (error) {
			setConfirmAction({ type: "delete", batch, deleteBlocked: true });
			const message =
				error instanceof Error
					? error.message
					: "Could not check the batch orders.";
			setConfirmError(
				`Could not verify whether this batch has confirmed orders. ${message}`,
			);
		} finally {
			setIsCheckingOrders(false);
		}
	};

	const handleConfirmAction = async () => {
		if (!confirmAction || isConfirming) return;
		if (
			confirmAction.type === "delete" &&
			(confirmAction.deleteBlocked !== false || isCheckingOrders)
		) {
			return;
		}

		setIsConfirming(true);
		setConfirmError(null);
		try {
			const { data, error } = await authClient.token();
			if (error || !data?.token) {
				throw new Error(
					error?.message || "Your session has expired. Please sign in again.",
				);
			}

			if (confirmAction.type === "delete") {
				await deleteBatch(confirmAction.batch._id, data.token);
				setBatches((current) =>
					current.filter((batch) => batch._id !== confirmAction.batch._id),
				);
				toast.success("Batch deleted.");
			} else {
				const result = await updateBatchStatus(
					confirmAction.batch._id,
					"cancelled",
					data.token,
				);
				setBatches((current) =>
					current.map((batch) =>
						batch._id === confirmAction.batch._id ? result.data : batch,
					),
				);
				toast.success(result.message);
			}
			setConfirmAction(null);
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: "Please check your connection and try again.";
			setConfirmError(message);
			toast.error(
				confirmAction.type === "delete"
					? "Unable to delete batch"
					: "Unable to cancel batch",
				{ description: message },
			);
		} finally {
			setIsConfirming(false);
		}
	};

	return {
		batches: visibleBatches,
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
		onFilterChange: setFilter,
		onRetry: () => setReloadIndex((current) => current + 1),
		onDispatch: (batch: Batch) => void handleStatusChange(batch, "dispatched"),
		onDeliver: (batch: Batch) => void handleStatusChange(batch, "delivered"),
		onEdit: setEditingBatch,
		onCancel: (batch: Batch) => {
			setConfirmError(null);
			setConfirmAction({ type: "cancel", batch, deleteBlocked: false });
		},
		onDelete: (batch: Batch) => void prepareDelete(batch),
		onEditOpenChange: (open: boolean) => {
			if (!open) setEditingBatch(null);
		},
		onBatchUpdated: (updatedBatch: Batch) => {
			setBatches((current) =>
				current.map((batch) =>
					batch._id === updatedBatch._id ? updatedBatch : batch,
				),
			);
			setEditingBatch(null);
		},
		onConfirmOpenChange: (open: boolean) => {
			if (!open) {
				setConfirmAction(null);
				setConfirmError(null);
			}
		},
		onConfirm: () => void handleConfirmAction(),
	};
}
