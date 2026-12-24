"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { BD_DISTRICTS } from "@/components/shared/auth/bd-districts";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import type { Batch } from "@/features/batches";
import { createOrder, type CreateOrderInput } from "@/features/orders";
import { initiatePayment } from "@/features/payments";
import { authClient } from "@/lib/authentication/auth-client";

function formatPrice(value: number) {
	return `৳${new Intl.NumberFormat("en-BD", {
		maximumFractionDigits: 2,
	}).format(value)}`;
}

const QUICK_QUANTITIES = [1, 2, 5, 10];
const CHECKOUT_HOSTS = new Set([
	"sandbox.sslcommerz.com",
	"securepay.sslcommerz.com",
]);

export function BatchPriceCard({ batch }: { batch: Batch }) {
	const { data: session, isPending: isSessionPending } =
		authClient.useSession();
	const [isDialogOpen, setIsDialogOpen] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [buyerPhone, setBuyerPhone] = useState("");
	const [deliveryDistrict, setDeliveryDistrict] = useState("");
	const [deliveryAddress, setDeliveryAddress] = useState("");
	const [quantityKg, setQuantityKg] = useState("");
	const bookedKg = Math.max(0, batch.totalKg - batch.availableKg);
	const availableKg = Math.max(0, batch.availableKg);
	const minOrderKg = Math.max(1, Math.ceil(batch.minOrderKg));
	const quantity = Number(quantityKg) || 0;
	const subtotal = quantity * batch.pricePerKg;
	const total = subtotal + batch.deliveryCharge;
	const bookedPercent =
		batch.totalKg > 0
			? Math.min(100, Math.max(0, (bookedKg / batch.totalKg) * 100))
			: 0;

	const handlePreorder = () => {
		setIsDialogOpen(true);
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (!Number.isInteger(quantity) || quantity < minOrderKg) {
			toast.error(`Order at least ${minOrderKg} kg.`);
			return;
		}

		if (quantity > availableKg) {
			toast.error(`Only ${availableKg} kg is currently available.`);
			return;
		}

		if (!buyerPhone.trim() || !deliveryDistrict || !deliveryAddress.trim()) {
			toast.error("Complete your phone and delivery information.");
			return;
		}

		if (!session?.user) {
			toast.error("Please sign in to place a pre-order.");
			return;
		}

		setIsSubmitting(true);
		try {
			const { data, error } = await authClient.token();
			if (error || !data?.token) {
				throw new Error(
					error?.message || "Your session has expired. Please sign in again.",
				);
			}

			const orderData: CreateOrderInput = {
				batchId: batch._id,
				buyerPhone,
				deliveryAddress,
				deliveryDistrict,
				quantityKg: quantity,
			};

			const orderResponse = await createOrder(orderData, data.token);
			const paymentResponse = await initiatePayment(
				orderResponse.data._id,
				data.token,
			);
			const gatewayUrl = new URL(paymentResponse.data.gatewayUrl);
			console.log("SSLCommerz checkout URL:", paymentResponse.data);

			if (
				gatewayUrl.protocol !== "https:" ||
				!CHECKOUT_HOSTS.has(gatewayUrl.hostname)
			) {
				throw new Error(
					"The server returned an invalid SSLCommerz checkout URL.",
				);
			}

			window.location.assign(gatewayUrl.href);
		} catch (error) {
			toast.error("Unable to start checkout.", {
				description:
					error instanceof Error
						? error.message
						: "Please try again in a moment.",
			});
			setIsSubmitting(false);
		}
	};

	return (
		<section className="rounded-3xl border border-[#dce4d0] bg-white p-5 shadow-sm shadow-brand/5 sm:p-6">
			<p className="text-xs font-medium text-muted-foreground">Price per kg</p>
			<p className="mt-1 font-heading text-4xl leading-none font-semibold tracking-tight text-foreground sm:text-5xl">
				{formatPrice(batch.pricePerKg)}
			</p>

			<div className="mt-5">
				<div
					className="h-2.5 overflow-hidden rounded-full bg-[#e1e9d8]"
					role="progressbar"
					aria-label="Batch quantity booked"
					aria-valuemin={0}
					aria-valuemax={batch.totalKg}
					aria-valuenow={bookedKg}
				>
					<div
						className="h-full rounded-full bg-harvest transition-[width]"
						style={{ width: `${bookedPercent}%` }}
					/>
				</div>
				<div className="mt-2 flex justify-between gap-3 text-xs text-muted-foreground">
					<span>{bookedKg} kg booked</span>
					<span>{availableKg} kg left</span>
				</div>
			</div>

			<Button
				onClick={handlePreorder}
				type="button"
				disabled={batch.status !== "open" || availableKg < minOrderKg}
				className="mt-5 h-11 w-full rounded-full bg-harvest font-semibold text-foreground shadow-sm shadow-harvest/20 hover:bg-harvest/85"
			>
				Pre-order now
			</Button>
			<p className="mt-2 text-center text-[11px] text-muted-foreground">
				Pay securely with SSLCommerz.
			</p>

			<Dialog
				open={isDialogOpen}
				onOpenChange={(open) => {
					if (!isSubmitting) setIsDialogOpen(open);
				}}
			>
				<DialogContent
					showCloseButton
					className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-3xl border border-[#dce4d0] bg-white p-0 text-foreground shadow-2xl sm:max-w-3xl"
				>
					<form onSubmit={handleSubmit}>
						<DialogHeader className="px-6 pt-6 pb-2 sm:px-7 sm:pt-7">
							<DialogTitle className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
								Pre-order this batch
							</DialogTitle>
						</DialogHeader>

						{!isSessionPending && !session?.user && (
							<p className="px-6 text-sm text-destructive sm:px-7">
								Please sign in before placing a pre-order.
							</p>
						)}

						<div className="grid gap-4 px-6 py-3 sm:grid-cols-2 sm:px-7">
							<div className="space-y-1.5">
								<Label htmlFor="buyer-name">Name</Label>
								<Input
									id="buyer-name"
									value={session?.user?.name ?? ""}
									readOnly
									className="h-11 rounded-xl border-[#dce4d0] bg-[#f4f6ef] px-3.5"
								/>
							</div>
							<div className="space-y-1.5">
								<Label htmlFor="buyer-email">Email</Label>
								<Input
									id="buyer-email"
									type="email"
									value={session?.user?.email ?? ""}
									readOnly
									className="h-11 rounded-xl border-[#dce4d0] bg-[#f4f6ef] px-3.5"
								/>
							</div>
							<div className="space-y-1.5">
								<Label htmlFor="buyer-phone">Phone</Label>
								<Input
									id="buyer-phone"
									type="tel"
									autoComplete="tel"
									required
									value={buyerPhone}
									onChange={(event) => setBuyerPhone(event.target.value)}
									placeholder="01XXXXXXXXX"
									className="h-11 rounded-xl border-[#dce4d0] px-3.5"
								/>
							</div>
							<div className="space-y-1.5">
								<Label htmlFor="delivery-district">Delivery district</Label>
								<Select
									value={deliveryDistrict}
									onValueChange={(value) => setDeliveryDistrict(value ?? "")}
								>
									<SelectTrigger
										id="delivery-district"
										className="h-11 w-full rounded-xl border-[#dce4d0] px-3.5"
									>
										<SelectValue placeholder="Choose a district" />
									</SelectTrigger>
									<SelectContent>
										{BD_DISTRICTS.map((district) => (
											<SelectItem key={district} value={district}>
												{district}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
							<div className="space-y-1.5 sm:col-span-2">
								<Label htmlFor="delivery-address">Delivery address</Label>
								<Input
									id="delivery-address"
									autoComplete="street-address"
									required
									value={deliveryAddress}
									onChange={(event) => setDeliveryAddress(event.target.value)}
									placeholder="House, road, area"
									className="h-11 rounded-xl border-[#dce4d0] px-3.5"
								/>
							</div>
							<div className="space-y-2">
								<Label htmlFor="quantity-kg">Quantity (kg)</Label>
								<Input
									id="quantity-kg"
									type="number"
									required
									min={minOrderKg}
									max={availableKg}
									step={1}
									value={quantityKg}
									onChange={(event) => setQuantityKg(event.target.value)}
									className="h-11 rounded-xl border-[#dce4d0] px-3.5"
								/>
								<p className="text-xs text-muted-foreground">
									Minimum {minOrderKg} kg, {availableKg} kg left
								</p>
								<div className="flex flex-wrap gap-1.5">
									{QUICK_QUANTITIES.map((amount) => (
										<Button
											key={amount}
											type="button"
											variant="outline"
											size="sm"
											disabled={
												amount < minOrderKg ||
												amount > availableKg ||
												isSubmitting
											}
											onClick={() => setQuantityKg(String(amount))}
											className="h-7 rounded-full border-[#dce4d0] px-3 text-xs"
										>
											{amount} kg
										</Button>
									))}
								</div>
							</div>
							<div className="space-y-2 rounded-2xl bg-[#f4f6ef] p-4 text-sm">
								<div className="flex justify-between gap-4 text-muted-foreground">
									<span>
										{quantity} kg × {formatPrice(batch.pricePerKg)}
									</span>
									<span>{formatPrice(subtotal)}</span>
								</div>
								<div className="flex justify-between gap-4 text-muted-foreground">
									<span>Delivery</span>
									<span>{formatPrice(batch.deliveryCharge)}</span>
								</div>
								<div className="flex justify-between gap-4 border-t border-[#dce4d0] pt-2 font-semibold text-foreground">
									<span>Total</span>
									<span>{formatPrice(total)}</span>
								</div>
							</div>
						</div>

						<DialogFooter className="flex-row border-t-0 bg-transparent px-6 pt-2 pb-6 sm:px-7 sm:pb-7">
							<DialogClose
								render={
									<Button
										type="button"
										variant="outline"
										disabled={isSubmitting}
										className="h-10 rounded-full border-[#dce4d0] px-5"
									/>
								}
							>
								Cancel
							</DialogClose>
							<Button
								type="submit"
								disabled={
									isSubmitting ||
									isSessionPending ||
									!session?.user ||
									batch.status !== "open" ||
									availableKg < minOrderKg
								}
								className="h-10 rounded-full bg-harvest px-5 font-semibold text-foreground shadow-sm shadow-harvest/20 hover:bg-harvest/85"
							>
								{isSubmitting ? "Starting checkout..." : "Pay with SSLCommerz"}
							</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		</section>
	);
}
