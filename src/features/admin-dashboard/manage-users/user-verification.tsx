"use client";

import { BadgeCheck, LoaderCircle } from "lucide-react";
import { normalizeRole } from "@/lib/authentication/roles";
import { Button } from "@/components/ui/button";
import type { ManagedUser } from "./user-types";
import { getUserDisplayName } from "./user-utils";

type UserVerificationProps = {
	user: ManagedUser;
	isUpdating: boolean;
	onVerify: (user: ManagedUser) => void;
	onUnverify: (user: ManagedUser) => void;
};

export function UserVerification({
	user,
	isUpdating,
	onVerify,
	onUnverify,
}: UserVerificationProps) {
	if (normalizeRole(user.role) !== "operator") {
		return <span className="text-sm text-muted-foreground">Not needed</span>;
	}

	const displayName = getUserDisplayName(user);

	if (!user.isVerified) {
		return (
			<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
				<span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700">
					<span
						className="size-1.5 rounded-full bg-harvest"
						aria-hidden="true"
					/>
					Pending
				</span>
				<Button
					type="button"
					disabled={isUpdating}
					aria-busy={isUpdating}
					aria-label={`Verify ${displayName}`}
					onClick={() => onVerify(user)}
					className="h-9 rounded-full bg-brand px-4 text-sm font-semibold text-white shadow-sm shadow-brand/20 hover:bg-brand/90"
				>
					{isUpdating ? (
						<LoaderCircle
							className="size-3.5 animate-spin"
							aria-hidden="true"
						/>
					) : null}
					{isUpdating ? "Verifying..." : "Verify"}
				</Button>
			</div>
		);
	}

	return (
		<div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
			<span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-brand">
				<BadgeCheck className="size-3.5" aria-hidden="true" />
				Verified
			</span>
			<Button
				type="button"
				variant="ghost"
				disabled={isUpdating}
				aria-label={`Unverify ${displayName}`}
				onClick={() => onUnverify(user)}
				className="h-8 rounded-full px-3 text-xs font-semibold text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
			>
				Unverify
			</Button>
		</div>
	);
}
