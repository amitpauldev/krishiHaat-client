import { motion } from "framer-motion";

export function StepConnector({
	delay,
	reduced,
}: {
	delay: number;
	reduced: boolean;
}) {
	return (
		<>
			<span
				aria-hidden
				className="absolute top-16 -bottom-6 left-7 border-l-2 border-dashed border-harvest/60 sm:hidden"
			/>
			<svg
				aria-hidden
				viewBox="0 0 160 44"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				className="pointer-events-none absolute top-3 left-[calc(50%+3.5rem)] hidden w-[calc(100%-7rem)] text-harvest lg:block"
			>
				<motion.path
					d="M3 34 Q78 -12 156 32 M143 34 L156 32 L150 20"
					variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
					transition={{ delay, duration: reduced ? 0 : 0.52, ease: "easeOut" }}
				/>
			</svg>
		</>
	);
}
