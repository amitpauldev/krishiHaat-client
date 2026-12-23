import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	display: "swap",
});

const fraunces = Fraunces({
	variable: "--font-fraunces",
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	title: {
		default: "KrishiHaat | Farm to Home",
		template: "%s | KrishiHaat",
	},
	description:
		"Discover fresh agricultural produce directly from verified farmer groups. Pre-order your harvest with KrishiHaat — Farm to Home.",
	applicationName: "KrishiHaat",
	keywords: [
		"KrishiHaat",
		"Farm to Home",
		"Agriculture",
		"Fresh Produce",
		"Farmer Marketplace",
		"Harvest Pre-order",
		"Bangladesh Agriculture",
	],
	authors: [{ name: "Amit Paul" }],
	creator: "Amit Paul",
	publisher: "KrishiHaat",
	icons: {
		icon: "/icon.png",
		shortcut: "/icon.png",
		apple: "/icon.png",
	},
	openGraph: {
		title: "KrishiHaat | Farm to Home",
		description:
			"Connect directly with verified farmer groups. Discover and pre-order fresh agricultural harvests.",
		siteName: "KrishiHaat",
		type: "website",
		locale: "en_BD",
	},
	twitter: {
		card: "summary",
		title: "KrishiHaat | Farm to Home",
		description: "Fresh harvests, directly from farmers to your home.",
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: "#245C3A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
		>
			<body className="flex min-h-full flex-col font-sans">{children}</body>
		</html>
	);
}
