import Image from "next/image";
import Link from "next/link";

export function NavLogo() {
	return (
		<Link
			href="/"
			className="flex shrink-0 items-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
		>
			<Image
				src="/logo.png"
				alt="krishihaat logo"
				width={400}
				height={97}
				priority
				className="h-9 w-auto sm:h-10"
			/>
		</Link>
	);
}
