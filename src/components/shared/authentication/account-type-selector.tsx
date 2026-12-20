"use client";

import { Check, ShieldCheck, Sprout } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AccountType } from "./register-validation";

const ACCOUNT_TYPE_OPTIONS: readonly {
	value: AccountType;
	title: string;
	description: string;
	icon: typeof Sprout;
}[] = [
	{
		value: "user",
		title: "I want to buy",
		description: "User (buyer)",
		icon: ShieldCheck,
	},
	{
		value: "operator",
		title: "I sell my harvest",
		description: "Operator (farmer group)",
		icon: Sprout,
	},
];

type AccountTypeSelectorProps = {
	value: AccountType;
	onValueChange: (value: AccountType) => void;
};

export function AccountTypeSelector({
	value,
	onValueChange,
}: AccountTypeSelectorProps) {
	return (
		<div
			role="radiogroup"
			aria-labelledby="account-type-label"
			className="grid gap-3 sm:grid-cols-2"
		>
			{ACCOUNT_TYPE_OPTIONS.map((option) => {
				const selected = value === option.value;
				const Icon = option.icon;

				return (
					<label
						key={option.value}
						className={cn(
							"group relative flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3.5 transition-all has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-brand/25",
							selected
								? "border-brand bg-secondary shadow-sm"
								: "border-border bg-card hover:border-brand/35 hover:bg-secondary/40",
						)}
					>
						<input
							type="radio"
							name="accountType"
							value={option.value}
							checked={selected}
							onChange={() => onValueChange(option.value)}
							className="sr-only"
						/>
						<span
							className={cn(
								"flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors",
								selected
									? "bg-brand text-white"
									: "bg-muted text-muted-foreground group-hover:text-brand",
							)}
						>
							<Icon className="size-4.5" aria-hidden="true" />
						</span>
						<span className="flex min-w-0 flex-1 flex-col gap-1">
							<span
								className={cn(
									"text-[15px] leading-snug font-semibold",
									selected ? "text-brand" : "text-foreground",
								)}
							>
								{option.title}
							</span>
							<span className="text-xs leading-snug text-muted-foreground sm:text-[13px]">
								{option.description}
							</span>
						</span>
						{selected ? (
							<span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
								<Check className="size-3" aria-hidden="true" />
							</span>
						) : null}
					</label>
				);
			})}
		</div>
	);
}
