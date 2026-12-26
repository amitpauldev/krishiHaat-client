import Footer from "@/components/layout/footer/footer";
import { Navbar } from "@/components/layout/navbar/navbar";

export default function MainLayout({ children }: LayoutProps<"/">) {
	return (
		<div className="flex min-h-screen flex-col">
			<Navbar />
			<main className="flex flex-1 flex-col">{children}</main>
			<Footer />
		</div>
	);
}
