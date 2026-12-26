"use client";

import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActiveOrdersCard } from "./active-orders-card";
import { MonthlySpendingChart } from "./monthly-spending-chart";
import { MostBoughtCropsCard } from "./most-bought-crops-card";
import { NextHarvestCard } from "./next-harvest-card";
import { OrdersByStatusCard } from "./orders-by-status-card";
import { OverviewEmpty } from "./overview-empty";
import { OverviewHeader } from "./overview-header";
import { OverviewLoadError } from "./overview-load-error";
import { OverviewLoading } from "./overview-loading";
import { OverviewStatCards } from "./overview-stat-cards";
import { SpendingByCategoryChart } from "./spending-by-category-chart";
import { useUserOverview } from "./use-user-overview";

export function UserOverview() {
	const { overview, displayName, hasSession, isLoading, loadError, onRetry } =
		useUserOverview();

	return (
		<section className="space-y-6">
			<OverviewHeader name={displayName} />

			{isLoading ? (
				<OverviewLoading />
			) : !hasSession ? (
				<div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-sm shadow-brand/5">
					<div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
						<ShoppingBasket className="size-7" aria-hidden="true" />
					</div>
					<h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground">
						Sign in to view your overview
					</h2>
					<p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
						Sign in with your buyer account to track pre-orders, spending and
						upcoming harvests.
					</p>
					<Button
						render={<Link href="/login?callbackURL=%2Fdashboard%2Fuser" />}
						nativeButton={false}
						className="mt-6 h-11 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-light"
					>
						Sign in
					</Button>
				</div>
			) : loadError ? (
				<OverviewLoadError message={loadError} onRetry={onRetry} />
			) : (
				<>
					<OverviewStatCards stats={overview.stats} />

					{overview.stats.totalOrders === 0 ? (
						<OverviewEmpty />
					) : (
						<>
							{overview.nextHarvest ? (
								<NextHarvestCard nextHarvest={overview.nextHarvest} />
							) : null}

							<div className="grid gap-5 lg:grid-cols-5">
								<MonthlySpendingChart data={overview.monthlySpending} />
								<SpendingByCategoryChart
									slices={overview.spendingByCategory}
									totalSpent={overview.stats.totalSpent}
								/>
							</div>

							<div className="grid gap-5 lg:grid-cols-2">
								<div className="space-y-5">
									<OrdersByStatusCard
										items={overview.ordersByStatus}
										totalOrders={overview.stats.totalOrders}
									/>
									<MostBoughtCropsCard crops={overview.mostBoughtCrops} />
								</div>
								<ActiveOrdersCard orders={overview.activeOrders} />
							</div>
						</>
					)}
				</>
			)}
		</section>
	);
}
