"use client";

import { useState } from "react";
import { Search, ShoppingBag } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { BatchOrder } from "@/features/batches";
import { PaymentBadge } from "@/features/user-dashboard/my-orders/payment-badge";
import { ORDER_FILTERS, formatQuantity, formatTaka, getOrderStatusLabel } from "@/features/user-dashboard/my-orders/order-utils";

type BuyerOrder = Pick<BatchOrder, "_id" | "buyerName" | "buyerEmail" | "buyerPhone" |
	"deliveryAddress" | "deliveryDistrict" | "quantityKg" | "totalAmount" | "status" | "paymentStatus">;

const colors = {
	pending: "bg-amber-100 text-amber-900",
	confirmed: "bg-indigo-100 text-indigo-800",
	dispatched: "bg-sky-100 text-sky-800",
	delivered: "bg-emerald-100 text-emerald-800",
	cancelled: "bg-secondary text-muted-foreground",
	failed: "bg-red-100 text-red-800",
};

export function BuyerList({ orders }: { orders: BuyerOrder[] }) {
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("all");
	const query = search.trim().toLowerCase();
	const results = orders.filter(order =>
		(status === "all" || order.status === status) &&
		[order.buyerName, order.buyerEmail, order.buyerPhone].some(value =>
			value.toLowerCase().includes(query))
	);

	return (
		<section className="overflow-hidden rounded-3xl border bg-card">
			<div className="flex flex-col gap-3 p-5 @2xl:flex-row @2xl:items-center">
				<h2 className="mr-auto text-xl font-semibold">
					Orders <span aria-live="polite" className="ml-1 rounded-full bg-brand/10 px-2.5 py-1 text-sm text-brand">{results.length}</span>
				</h2>
				{orders.length > 0 && <>
					<div className="relative @2xl:w-64">
						<Search aria-hidden size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
						<Input type="search" aria-label="Search by buyer name, phone or email" placeholder="Name, phone or email" className="h-10 rounded-xl pl-9" value={search} onChange={event => setSearch(event.target.value)} />
					</div>
					<Select value={status} onValueChange={value => setStatus(value ?? "all")}>
						<SelectTrigger aria-label="Order status" className="min-w-36 rounded-xl data-[size=default]:h-10">
							<SelectValue>{status === "all" ? "All statuses" : ORDER_FILTERS.find(item => item.value === status)?.label}</SelectValue>
						</SelectTrigger>
						<SelectContent>
							{ORDER_FILTERS.map(item => <SelectItem key={item.value} value={item.value}>{item.value === "all" ? "All statuses" : item.label}</SelectItem>)}
						</SelectContent>
					</Select>
				</>}
			</div>
			{results.length === 0 ? (
				<div className="space-y-3 border-t p-10 text-center">
					<ShoppingBag className="mx-auto text-brand" aria-hidden />
					<p>{orders.length ? "No matching orders" : "No orders placed yet"}</p>
					{orders.length > 0 && <Button variant="outline" onClick={() => { setSearch(""); setStatus("all"); }}>Clear filters</Button>}
				</div>
			) : (
				<Table aria-label="Batch orders" className="@max-5xl:block">
					<TableHeader className="bg-secondary/60 @max-5xl:hidden">
						<TableRow>
							{["Buyer", "Contact", "Delivery", "Quantity", "Amount", "Status"].map(label =>
								<TableHead key={label} className="h-11 px-3 text-xs text-muted-foreground">{label}</TableHead>)}
						</TableRow>
					</TableHeader>
					<TableBody className="@max-5xl:grid @max-5xl:gap-3 @max-5xl:px-4 @max-5xl:pb-4">
						{results.map(order => (
							<TableRow key={order._id} className="hover:bg-brand/5 @max-5xl:grid @max-5xl:grid-cols-2 @max-5xl:rounded-2xl @max-5xl:border @max-5xl:p-2 [&>td]:px-3 @5xl:[&>td]:py-4">
								<TableCell className="col-span-2 whitespace-normal">
									<div className="flex items-center gap-3">
										<Avatar><AvatarFallback className="bg-brand/10 text-brand">{order.buyerName.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase()}</AvatarFallback></Avatar>
										<div className="wrap-anywhere @5xl:max-w-44">
											<p className="font-semibold">{order.buyerName}</p>
											<p className="text-xs text-muted-foreground">{order.buyerEmail}</p>
										</div>
									</div>
								</TableCell>
								<TableCell className="col-span-2"><a href={`tel:${order.buyerPhone}`} className="text-brand hover:underline">{order.buyerPhone}</a></TableCell>
								<TableCell className="col-span-2 wrap-anywhere whitespace-normal @5xl:max-w-60">
									{order.deliveryAddress}
									<p className="text-xs text-muted-foreground">{order.deliveryDistrict}</p>
								</TableCell>
								<TableCell className="tabular-nums">{formatQuantity(order.quantityKg)}</TableCell>
								<TableCell className="font-semibold tabular-nums @max-5xl:text-right">{formatTaka(order.totalAmount)}</TableCell>
								<TableCell className="col-span-2">
									<div className="flex flex-wrap items-start gap-1.5 @5xl:flex-col">
										<span className={`rounded-full px-2.5 py-1 text-xs font-medium ${colors[order.status]}`}>{getOrderStatusLabel(order.status)}</span>
										<PaymentBadge status={order.paymentStatus} />
									</div>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			)}
		</section>
	);
}
