"use client";

import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MyOrdersEmpty } from "./my-orders-empty";
import { MyOrdersLoadError } from "./my-orders-load-error";
import { MyOrdersLoading } from "./my-orders-loading";
import { MyOrdersToolbar } from "./my-orders-toolbar";
import { OrderDetailDialog } from "./order-detail-dialog";
import { OrdersMobileList } from "./orders-mobile-list";
import { OrdersTable } from "./orders-table";
import { useMyOrders } from "./use-my-orders";

export function MyOrdersManager() {
	const {
		orders,
		totalCount,
		hasSession,
		filter,
		counts,
		searchQuery,
		isLoading,
		loadError,
		selectedOrder,
		onFilterChange,
		onSearchChange,
		onSelectOrder,
		onSelectedOrderOpenChange,
		onRetry,
		onClearFilters,
	} = useMyOrders();

	return (
		<section className="space-y-6">
			<header>
				<h1 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">
					My orders
				</h1>
				<p className="mt-2 text-sm text-muted-foreground sm:text-base">
					Every pre-order you placed. Select an order to see its full details.
				</p>
			</header>

			{isLoading ? (
				<MyOrdersLoading />
			) : !hasSession ? (
				<div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-sm shadow-brand/5">
					<div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
						<ShoppingBasket className="size-7" aria-hidden="true" />
					</div>
					<h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
						Sign in to view your orders
					</h2>
					<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
						Sign in with your buyer account to track your pre-orders and
						deliveries.
					</p>
					<Button
						render={
							<Link href="/login?callbackURL=%2Fdashboard%2Fuser%2Forders" />
						}
						nativeButton={false}
						className="mt-6 h-11 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-light"
					>
						Sign in
					</Button>
				</div>
			) : loadError ? (
				<MyOrdersLoadError message={loadError} onRetry={onRetry} />
			) : (
				<>
					{totalCount > 0 ? (
						<MyOrdersToolbar
							filter={filter}
							counts={counts}
							searchQuery={searchQuery}
							onFilterChange={onFilterChange}
							onSearchChange={onSearchChange}
						/>
					) : null}

					{totalCount === 0 ? (
						<MyOrdersEmpty variant="no-orders" />
					) : orders.length === 0 ? (
						<MyOrdersEmpty variant="no-matches" onClearFilters={onClearFilters} />
					) : (
						<>
							<OrdersTable orders={orders} onSelectOrder={onSelectOrder} />
							<OrdersMobileList
								orders={orders}
								onSelectOrder={onSelectOrder}
							/>
						</>
					)}
				</>
			)}

			<OrderDetailDialog
				order={selectedOrder}
				onOpenChange={onSelectedOrderOpenChange}
			/>
		</section>
	);
}
