"use client";

import { useSearchParams } from "next/navigation";

const SuccessPage = () => {
	const searchParams = useSearchParams();

	const orderId = searchParams.get("orderId");

	return <div>SuccessPage</div>;
};

export default SuccessPage;
