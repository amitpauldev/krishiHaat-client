import HarvestChat from "./harvest-chat";

export const metadata = { title: "Harvest Assistant" };

export default function AiAssistantPage() {
	return (
		<section className="relative isolate flex flex-1 flex-col overflow-hidden bg-[linear-gradient(#f5f8eb,#fff9e8)] text-[#163e2c]">
			<svg aria-hidden viewBox="0 0 1440 270" preserveAspectRatio="xMidYMax slice"
				className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 w-full lg:h-60">
				<circle cx="1210" cy="158" r="85" fill="#ffe2a0" />
				<path fill="#dce8bf" d="M0 75 Q240 70 550 215 T1440 100 V270 H0Z" />
				<path fill="#bed49c" d="M0 235 Q300 85 720 205 Q1140 70 1440 147 V270 H0Z" />
				<g fill="#759969">
					<ellipse cx="116" cy="104" rx="18" ry="57" />
					<ellipse cx="83" cy="127" rx="13" ry="41" />
					<ellipse cx="1326" cy="130" rx="19" ry="52" />
					<ellipse cx="1364" cy="139" rx="13" ry="40" />
				</g>
				<path fill="#fff2cd" d="M151 166 V119 L181 91 L211 119 H258 V170Z" />
				<path fill="#c88149" d="M140 122 L179 85 H234 L268 122 H209 L179 96 L151 122Z" />
				<path fill="#567954" d="M171 163 V133 H188 V163 M221 131 h15 v15 h-15Z" />
				<path fill="#a4c58a" d="M0 152 Q300 131 760 270 H0Z" />
				<path fill="#8eb47c" d="M620 270 Q1060 210 1440 125 V270Z" />
				<path fill="none" stroke="#fff6cb" strokeWidth="5" opacity=".55"
					d="M-40 178 Q174 184 416 275 M-40 210 Q99 213 220 275 M960 275 Q1250 196 1490 185 M1170 275 Q1320 227 1490 221" />
			</svg>
			<HarvestChat />
		</section>
	);
}
