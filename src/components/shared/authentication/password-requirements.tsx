import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PASSWORD_RULES } from "./register-validation";

type PasswordRequirementsProps = {
	id?: string;
	password: string;
};

export function PasswordRequirements({
	id,
	password,
}: PasswordRequirementsProps) {
	return (
		<ul id={id} className="flex flex-col gap-1.5 pt-0.5">
			{PASSWORD_RULES.map((rule) => {
				const passed = rule.test(password);

				return (
					<li
						key={rule.id}
						className={cn(
							"flex items-center gap-2 text-[13px] transition-colors",
							passed ? "font-medium text-brand" : "text-muted-foreground",
						)}
					>
						{passed ? (
							<span className="flex size-4 items-center justify-center rounded-full bg-brand text-white">
								<Check className="size-2.5" aria-hidden="true" />
							</span>
						) : (
							<span
								aria-hidden="true"
								className="flex size-4 items-center justify-center"
							>
								<span className="size-1.5 rounded-full border border-muted-foreground/60" />
							</span>
						)}
						<span>{rule.label}</span>
						<span className="sr-only">{passed ? " — met" : " — not met"}</span>
					</li>
				);
			})}
		</ul>
	);
}
