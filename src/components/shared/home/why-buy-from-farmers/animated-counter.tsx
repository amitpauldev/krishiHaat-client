"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

export function AnimatedCounter({ value }: { value: number }) {
	const ref = useRef<HTMLSpanElement>(null);
	const visible = useInView(ref, { once: true });
	const reduced = useReducedMotion();
	const formatted = value.toLocaleString("en-US");

	useEffect(() => {
		const node = ref.current;
		if (!node || !visible || reduced) return;
		const animation = animate(0, value, {
			duration: 1.5,
			ease: "easeOut",
			onUpdate: (n) => {
				node.textContent = Math.floor(n).toLocaleString("en-US");
			},
			onComplete: () => { node.textContent = formatted; },
		});
		return () => animation.stop();
	}, [value, visible, reduced, formatted]);

	return (
		<>
			<span className="sr-only">{formatted}</span>
			<span aria-hidden ref={ref}>{reduced ? formatted : "0"}</span>
		</>
	);
}
