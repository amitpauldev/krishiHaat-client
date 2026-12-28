import { ArrowLeft, Boxes, Scale, ShoppingBag, Wheat } from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getBatchById, getBatchOrders } from "@/features/batches";
import {
	formatQuantity,
	formatTaka,
} from "@/features/user-dashboard/my-orders/order-utils";
import { auth } from "@/lib/authentication/auth";
import { BuyerList } from "./_components/buyer-list";

const batchColors = {
	open: "bg-brand/10 text-brand",
	dispatched: "bg-sky-100 text-sky-800",
	delivered: "bg-emerald-100 text-emerald-800",
	cancelled: "bg-red-100 text-red-800",
};

export default async function OrderDetailsPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const { token } = await auth.api.getToken({ headers: await headers() });
	if (!token) redirect("/unauthorized");

	const [{ data: batch }, { data: orders }] = await Promise.all([
		getBatchById(id),
		getBatchOrders(id, token),
	]);
	const paid = orders.filter((order) => order.paymentStatus === "paid");
	const revenue = paid.reduce((sum, order) => sum + order.totalAmount, 0);
	const sold = paid.reduce((sum, order) => sum + order.quantityKg, 0);
	const exceptions = orders.filter(
		(order) => order.status === "cancelled" || order.status === "failed",
	).length;
	const remaining = batch.totalKg > 0 ? batch.availableKg / batch.totalKg : 0;
	const stats = [
		{
			label: "Total orders",
			value: orders.length,
			note: exceptions + " failed or cancelled",
			icon: ShoppingBag,
		},
		{
			label: "Sold",
			value: formatQuantity(sold),
			note: "Paid orders only",
			icon: Scale,
		},
		{
			label: "Available",
			value: formatQuantity(batch.availableKg),
			note: "Of " + formatQuantity(batch.totalKg),
			icon: Boxes,
		},
	];

	return (
		<main className="@container min-w-0 space-y-6">
			<header>
				<Link
					href="/dashboard/operator/my-batches"
					className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline"
				>
					<ArrowLeft size={16} /> My batches
				</Link>
				<div className="mt-3 flex flex-wrap items-center gap-3">
					<h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
						{batch.title}
					</h1>
					<span
						className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${batchColors[batch.status]}`}
					>
						{batch.status}
					</span>
				</div>
				<p className="mt-1 text-sm text-muted-foreground">
					{batch.cropName} · {batch.district} · {formatTaka(batch.pricePerKg)}
					/kg
				</p>
			</header>
			<section
				aria-label="Batch summary"
				className="grid gap-4 @4xl:grid-cols-[1.2fr_2fr]"
			>
				<div className="relative isolate overflow-hidden rounded-3xl bg-brand p-6 text-white">
					<Wheat
						aria-hidden
						className="absolute -right-5 -top-6 -z-10 size-40 rotate-12 opacity-10"
					/>
					<p className="text-sm font-medium">Paid revenue</p>
					<p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">
						{formatTaka(revenue)}
					</p>
					<div className="mt-6 flex justify-between text-xs">
						<span>Stock remaining</span>
						<span>{Math.round(remaining * 100)}%</span>
					</div>
					<meter
						aria-label="Stock remaining"
						value={remaining}
						className="mt-2 block h-3 w-full accent-amber-300"
					/>
				</div>
				<div className="grid gap-3 @md:grid-cols-3">
					{stats.map(({ label, value, note, icon: Icon }) => (
						<div
							key={label}
							className="flex items-center gap-3 rounded-3xl border bg-card p-4 @md:flex-col @md:items-start @md:justify-center"
						>
							<div className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
								<Icon size={20} aria-hidden />
							</div>
							<div>
								<p className="text-sm text-muted-foreground">{label}</p>
								<p className="my-1 text-2xl font-semibold tracking-tight tabular-nums">
									{value}
								</p>
								<p className="text-xs text-muted-foreground">{note}</p>
							</div>
						</div>
					))}
				</div>
			</section>
			<BuyerList
				orders={orders.map(
					({
						_id,
						buyerName,
						buyerEmail,
						buyerPhone,
						deliveryAddress,
						deliveryDistrict,
						quantityKg,
						totalAmount,
						status,
						paymentStatus,
					}) => ({
						_id,
						buyerName,
						buyerEmail,
						buyerPhone,
						deliveryAddress,
						deliveryDistrict,
						quantityKg,
						totalAmount,
						status,
						paymentStatus,
					}),
				)}
			/>
		</main>
	);
}
