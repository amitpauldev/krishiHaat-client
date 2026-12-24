import { PaymentResult } from "../_components/payment-result";

export default async function SuccessPage({
	searchParams,
}: {
	searchParams: Promise<{ orderId?: string | string[] }>;
}) {
	const { orderId } = await searchParams;

	return (
		<PaymentResult
			status="success"
			orderId={typeof orderId === "string" ? orderId : undefined}
		/>
	);
}
