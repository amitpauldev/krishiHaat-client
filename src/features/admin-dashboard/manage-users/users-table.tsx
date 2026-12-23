"use client";

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { formatJoinedDate } from "./format-joined-date";
import type { ManagedUser } from "./user-types";
import { UserIdentity } from "./user-identity";
import { UserRoleBadge } from "./user-role-badge";
import { UserVerification } from "./user-verification";

type UsersTableProps = {
	users: ManagedUser[];
	updatingIds: ReadonlySet<string>;
	onVerify: (user: ManagedUser) => void;
	onUnverify: (user: ManagedUser) => void;
};

export function UsersTable({
	users,
	updatingIds,
	onVerify,
	onUnverify,
}: UsersTableProps) {
	return (
		<>
			<div className="hidden overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-brand/5 xl:block">
				<Table className="table-fixed border-collapse text-left">
					<TableHeader className="bg-secondary/60 [&_tr]:border-0">
						<TableRow className="border-0 hover:bg-transparent">
							<TableHead className="h-auto w-[38%] px-6 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
								User
							</TableHead>
							<TableHead className="h-auto w-[12%] px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
								Role
							</TableHead>
							<TableHead className="h-auto w-[14%] px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
								District
							</TableHead>
							<TableHead className="h-auto w-[15%] px-4 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
								Joined
							</TableHead>
							<TableHead className="h-auto w-[21%] px-6 py-4 text-xs font-semibold tracking-wide text-muted-foreground">
								Verification
							</TableHead>
						</TableRow>
					</TableHeader>

					<TableBody className="[&_tr:last-child]:border-0">
						{users.map((user) => (
							<TableRow
								key={user.id}
								className="border-border/80 align-middle transition-colors hover:bg-secondary/20"
							>
								<TableCell className="px-6 py-5">
									<UserIdentity user={user} />
								</TableCell>
								<TableCell className="px-4 py-5">
									<UserRoleBadge role={user.role} />
								</TableCell>
								<TableCell className="px-4 py-5 text-sm text-foreground">
									<span
										className="block truncate"
										title={user.district ?? undefined}
									>
										{user.district ?? "—"}
									</span>
								</TableCell>
								<TableCell className="px-4 py-5 text-sm whitespace-nowrap text-foreground">
									{formatJoinedDate(user.createdAt)}
								</TableCell>
								<TableCell className="px-6 py-5 whitespace-normal">
									<UserVerification
										user={user}
										isUpdating={updatingIds.has(user.id)}
										onVerify={onVerify}
										onUnverify={onUnverify}
									/>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>

			<ul className="space-y-4 xl:hidden">
				{users.map((user) => (
					<li
						key={user.id}
						className="rounded-3xl border border-border bg-card p-4 shadow-sm shadow-brand/5 sm:p-5"
					>
						<UserIdentity user={user} />

						<dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl bg-secondary/40 px-4 py-3.5 text-sm sm:grid-cols-3">
							<div>
								<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
									Role
								</dt>
								<dd className="mt-1.5">
									<UserRoleBadge role={user.role} />
								</dd>
							</div>
							<div className="min-w-0">
								<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
									District
								</dt>
								<dd
									className="mt-2 truncate font-medium text-foreground"
									title={user.district ?? undefined}
								>
									{user.district ?? "—"}
								</dd>
							</div>
							<div>
								<dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
									Joined
								</dt>
								<dd className="mt-2 font-medium text-foreground">
									{formatJoinedDate(user.createdAt)}
								</dd>
							</div>
						</dl>

						<div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
							<span className="text-[11px] font-bold tracking-[0.12em] text-muted-foreground uppercase">
								Verification
							</span>
							<UserVerification
								user={user}
								isUpdating={updatingIds.has(user.id)}
								onVerify={onVerify}
								onUnverify={onUnverify}
							/>
						</div>
					</li>
				))}
			</ul>
		</>
	);
}
