import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { StepConnector } from "./step-connector";

type StepProps = {
	icon: LucideIcon;
	title: string;
	description: string;
	index: number;
	last: boolean;
	reduced: boolean;
};

export function HarvestStep({
	icon: Icon,
	title,
	description,
	index,
	last,
	reduced,
}: StepProps) {
	const delay = reduced ? 0 : index * 0.12;
	const warm = index % 2 === 1;

	return (
		<motion.li
			className="relative flex gap-5 sm:flex-col sm:items-center sm:px-4 sm:text-center"
			variants={{
				hidden: { opacity: 0.65, y: 14 },
				visible: { opacity: 1, y: 0 },
			}}
			transition={{ delay, duration: reduced ? 0 : 0.4 }}
		>
			{!last && <StepConnector delay={delay} reduced={reduced} />}
			<motion.div
				aria-hidden
				className={`relative grid size-14 shrink-0 place-items-center rounded-[40%_60%_48%_52%] sm:size-20 ${warm ? "bg-[#fff2d5] text-[#955511]" : "bg-[#e7f2dd] text-brand"}`}
				whileHover={reduced ? undefined : { y: -5, rotate: warm ? 5 : -5 }}
				transition={{ type: "spring", stiffness: 300, damping: 18 }}
			>
				<Icon className="size-7 sm:size-9" strokeWidth={1.7} />
				<span className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full bg-brand text-xs font-semibold text-white ring-2 ring-white sm:size-7">
					{index + 1}
				</span>
			</motion.div>
			<div className="max-w-sm">
				<h3 className="font-heading text-xl font-semibold tracking-tight text-[#172f21]">
					{title}
				</h3>
				<p className="mt-2 text-sm leading-6 text-muted-foreground">
					{description}
				</p>
			</div>
		</motion.li>
	);
}
