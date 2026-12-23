"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { getErrorMessage } from "./get-error-message";
import { UnverifyUserDialog } from "./unverify-user-dialog";
import type { ManagedUser, UserFilter } from "./user-types";
import {
	filterUsers,
	getFilterCounts,
	getUserDisplayName,
} from "./user-utils";
import { fetchAdminUsers, updateUserVerification } from "./users-api";
import { UsersEmpty } from "./users-empty";
import { UsersHeader } from "./users-header";
import { UsersLoadError } from "./users-load-error";
import { UsersLoading } from "./users-loading";
import { UsersTable } from "./users-table";
import { UsersToolbar } from "./users-toolbar";

type LoadMode = "initial" | "refresh";

export function UsersManager() {
	const [users, setUsers] = useState<ManagedUser[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [isRefreshing, setIsRefreshing] = useState(false);
	const [loadError, setLoadError] = useState<string | null>(null);
	const [activeFilter, setActiveFilter] = useState<UserFilter>("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [updatingIds, setUpdatingIds] = useState<Set<string>>(
		() => new Set(),
	);
	const [unverifyTarget, setUnverifyTarget] = useState<ManagedUser | null>(
		null,
	);
	const requestIdRef = useRef(0);

	const reloadUsers = async (mode: LoadMode) => {
		const requestId = ++requestIdRef.current;

		if (mode === "initial") {
			setIsLoading(true);
			setLoadError(null);
		} else {
			setIsRefreshing(true);
		}

		try {
			const nextUsers = await fetchAdminUsers();
			if (requestId !== requestIdRef.current) return;
			setUsers(nextUsers);
		} catch (error) {
			if (requestId !== requestIdRef.current) return;

			const message = getErrorMessage(
				error,
				"Please check your connection and try again.",
			);

			if (mode === "initial") {
				setLoadError(message);
			} else {
				toast.error("Unable to refresh users", { description: message });
			}
		} finally {
			if (requestId === requestIdRef.current) {
				setIsLoading(false);
				setIsRefreshing(false);
			}
		}
	};

	useEffect(() => {
		let isCurrent = true;
		const requestId = ++requestIdRef.current;

		const loadInitialUsers = async () => {
			try {
				const nextUsers = await fetchAdminUsers();
				if (!isCurrent || requestId !== requestIdRef.current) return;
				setUsers(nextUsers);
			} catch (error) {
				if (!isCurrent || requestId !== requestIdRef.current) return;
				setLoadError(
					getErrorMessage(
						error,
						"Please check your connection and try again.",
					),
				);
			} finally {
				if (isCurrent && requestId === requestIdRef.current) {
					setIsLoading(false);
				}
			}
		};

		void loadInitialUsers();

		return () => {
			isCurrent = false;
			requestIdRef.current += 1;
		};
	}, []);

	const filterCounts = useMemo(() => getFilterCounts(users), [users]);
	const visibleUsers = useMemo(
		() => filterUsers(users, activeFilter, searchQuery),
		[users, activeFilter, searchQuery],
	);

	const handleVerify = async (user: ManagedUser) => {
		if (updatingIds.has(user.id)) return;

		setUpdatingIds((current) => new Set(current).add(user.id));

		try {
			const updatedUser = await updateUserVerification(user, true);
			setUsers((current) =>
				current.map((item) =>
					item.id === updatedUser.id ? updatedUser : item,
				),
			);
			toast.success(`${getUserDisplayName(updatedUser)} verified.`, {
				description: "They can now post batches.",
			});
		} catch (error) {
			toast.error("Unable to verify user", {
				description: getErrorMessage(
					error,
					"Please check your connection and try again.",
				),
			});
		} finally {
			setUpdatingIds((current) => {
				const next = new Set(current);
				next.delete(user.id);
				return next;
			});
		}
	};

	const handleUnverified = (updatedUser: ManagedUser) => {
		setUsers((current) =>
			current.map((item) =>
				item.id === updatedUser.id ? updatedUser : item,
			),
		);
		setUnverifyTarget(null);
		toast.success(`${getUserDisplayName(updatedUser)} unverified.`, {
			description: "They can no longer post batches until verified again.",
		});
	};

	const handleClearFilters = () => {
		setActiveFilter("all");
		setSearchQuery("");
	};

	if (isLoading) {
		return <UsersLoading />;
	}

	if (loadError) {
		return (
			<UsersLoadError
				message={loadError}
				onRetry={() => void reloadUsers("initial")}
			/>
		);
	}

	return (
		<section className="space-y-7">
			<UsersHeader
				counts={filterCounts}
				activeFilter={activeFilter}
				onFilterChange={setActiveFilter}
			/>

			<div className="space-y-4">
				{users.length > 0 ? (
					<UsersToolbar
						searchQuery={searchQuery}
						onSearchChange={setSearchQuery}
						totalCount={users.length}
						visibleCount={visibleUsers.length}
						isRefreshing={isRefreshing}
						onRefresh={() => void reloadUsers("refresh")}
					/>
				) : null}

				{users.length === 0 ? (
					<UsersEmpty
						hasAnyUsers={false}
						isRefreshing={isRefreshing}
						onRefresh={() => void reloadUsers("refresh")}
						onClearFilters={handleClearFilters}
					/>
				) : visibleUsers.length === 0 ? (
					<UsersEmpty
						hasAnyUsers
						isRefreshing={isRefreshing}
						onRefresh={() => void reloadUsers("refresh")}
						onClearFilters={handleClearFilters}
					/>
				) : (
					<UsersTable
						users={visibleUsers}
						updatingIds={updatingIds}
						onVerify={(user) => void handleVerify(user)}
						onUnverify={setUnverifyTarget}
					/>
				)}
			</div>

			{unverifyTarget ? (
				<UnverifyUserDialog
					key={unverifyTarget.id}
					user={unverifyTarget}
					onOpenChange={(open) => {
						if (!open) setUnverifyTarget(null);
					}}
					onUnverified={handleUnverified}
				/>
			) : null}
		</section>
	);
}
