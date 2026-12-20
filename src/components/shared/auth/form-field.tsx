import type { ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FormFieldProps = {
	id: string;
	label: string;
	error?: string;
	className?: string;
	children: ReactNode;
};

export function FormField({
	id,
	label,
	error,
	className,
	children,
}: FormFieldProps) {
	return (
		<div className={cn("flex flex-col gap-2", className)}>
			<Label
				htmlFor={id}
				className="text-sm leading-none font-semibold text-foreground"
			>
				{label}
			</Label>
			{children}
			{error ? (
				<p
					id={`${id}-error`}
					role="alert"
					className="flex items-start gap-1.5 text-xs font-medium text-destructive"
				>
					<CircleAlert className="mt-px size-3.5 shrink-0" aria-hidden="true" />
					<span>{error}</span>
				</p>
			) : null}
		</div>
	);
}
