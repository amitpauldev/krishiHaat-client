"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Layers, PackageOpen, Plus, Scale, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/authentication/auth-client";
import { getOperatorStats, type OperatorStats } from "@/features/batches";
import { OverviewLoading } from "@/features/user-dashboard/overview/overview-loading";
import { formatKg, formatTaka, getFirstName } from "@/features/user-dashboard/overview/overview-utils";
import { RevenueCharts } from "./revenue-charts";
import { BatchPanels } from "./batch-panels";

export function OperatorOverview() {
	const { data, isPending } = authClient.useSession();
	const user = data?.user;
	if (isPending || !user) return <OverviewLoading />;
	const verified = user.role === "operator" && user.isVerified;
	return (
		<section className="space-y-6">
			<header className="flex flex-wrap items-center justify-between gap-4">
				<div>
					<h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
						Welcome back, {getFirstName(user.name)}
					</h1>
					<p className="mt-1 text-sm text-muted-foreground">{user.farmName}</p>
				</div>
				{verified && (
					<Button render={<Link href="/dashboard/operator/add-batch" />} nativeButton={false}
						className="h-11 rounded-full bg-harvest px-5 text-foreground shadow-sm hover:bg-harvest/85">
						<Plus /> Add batch
					</Button>
				)}
			</header>
			{verified ? <Analytics key={user.id} /> : (
				<Message title="Verification pending" detail="Your farm overview will appear once an administrator verifies your operator account." />
			)}
		</section>
	);
}

function Message({ title, detail }: { title: string; detail: string }) {
	return <div className="rounded-3xl border bg-card px-5 py-12 text-center">
		<h2 className="font-heading text-xl font-semibold">{title}</h2>
		<p className="mt-2 text-sm text-muted-foreground">{detail}</p>
	</div>;
}

function Analytics() {
	const [stats, setStats] = useState<OperatorStats>();
	const [error, setError] = useState("");
	const [attempt, retry] = useState(0);
	useEffect(() => {
		let active = true;
		async function load() {
			const { data } = await authClient.token();
			if (!data?.token) throw new Error("Please sign in again.");
			const result = await getOperatorStats(data.token);
			if (!result.data?.monthlyRevenue) throw new Error("Overview data is unavailable.");
			if (active) setStats(result.data);
		}
		load().catch(reason => {
			if (active) setError(reason instanceof Error ? reason.message : "Unable to load statistics.");
		});
		return () => { active = false; };
	}, [attempt]);

	if (error) return <div role="alert" className="space-y-3 text-center">
		<Message title="Couldn't load your overview" detail={error} />
		<Button onClick={() => { setError(""); retry(n => n + 1); }}>Try again</Button>
	</div>;
	if (!stats) return <OverviewLoading />;

	const cards = [
		["Total batches", stats.totalBatches, Layers],
		["Open batches", stats.openBatches, PackageOpen],
		["Total kg sold", formatKg(stats.totalKgSold), Scale],
		["Total revenue", formatTaka(stats.totalRevenue), Wallet],
	] as const;
	return <>
		<div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
			{cards.map(([label, value, Icon]) => {
				const featured = Icon === Wallet;
				return <article key={label} className={`rounded-3xl border p-4 shadow-sm shadow-brand/5 sm:p-5 ${featured ? "border-brand bg-brand text-white" : "bg-card"}`}>
					<div className="flex items-center justify-between gap-1 text-xs font-medium sm:text-sm">
						{label}
						<Icon className={`size-7 shrink-0 rounded-full p-1.5 sm:size-9 sm:p-2 ${featured ? "bg-white/10 text-harvest" : "bg-secondary text-brand"}`} />
					</div>
					<p className={`mt-2 font-heading text-xl font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-3xl ${featured ? "text-harvest" : ""}`}>{value}</p>
					{featured && <p className="mt-1 text-xs text-white/80">Excludes pending refunds</p>}
				</article>;
			})}
		</div>
		{stats.totalBatches ? <>
			<RevenueCharts stats={stats} />
			<BatchPanels stats={stats} />
		</> : <Message title="Start your first harvest" detail="Use Add batch to list your produce and start tracking bookings here." />}
	</>;
}
