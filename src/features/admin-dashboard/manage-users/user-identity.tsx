import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { ManagedUser } from "./user-types";
import { getUserDisplayName, getUserInitials } from "./user-utils";

type UserIdentityProps = {
	user: ManagedUser;
};

export function UserIdentity({ user }: UserIdentityProps) {
	const displayName = getUserDisplayName(user);
	const meta = [user.email, user.farmName].filter(
		(value): value is string => Boolean(value),
	);

	return (
		<div className="flex min-w-0 items-center gap-3.5">
			<Avatar className="size-11 shrink-0 shadow-sm ring-2 ring-background">
				{user.image ? (
					<AvatarImage
						src={user.image}
						alt=""
						referrerPolicy="no-referrer"
					/>
				) : null}
				<AvatarFallback className="bg-brand text-xs font-bold tracking-wide text-white">
					{getUserInitials(displayName)}
				</AvatarFallback>
			</Avatar>

			<div className="min-w-0">
				<p className="truncate text-[15px] leading-5 font-bold text-foreground">
					{displayName}
				</p>
				<p
					className="mt-1 truncate text-sm text-muted-foreground"
					title={meta.length > 0 ? meta.join(" · ") : undefined}
				>
					{meta.length > 0 ? meta.join(" · ") : "No contact details"}
				</p>
			</div>
		</div>
	);
}
