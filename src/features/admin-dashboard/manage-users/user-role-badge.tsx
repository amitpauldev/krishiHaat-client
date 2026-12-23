import {
	normalizeRole,
	ROLE_BADGE_STYLES,
	ROLE_LABELS,
} from "@/lib/authentication/roles";
import { cn } from "@/lib/utils";

type UserRoleBadgeProps = {
	role: string;
};

export function UserRoleBadge({ role }: UserRoleBadgeProps) {
	const normalizedRole = normalizeRole(role);

	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
				ROLE_BADGE_STYLES[normalizedRole],
			)}
		>
			{ROLE_LABELS[normalizedRole]}
		</span>
	);
}
