import type { Metadata } from "next";
import { PaymentHistoryManager } from "@/features/user-dashboard/payment-history";

export const metadata: Metadata = {
	title: "Payment History",
};

const UserAllPayments = () => {
	return <PaymentHistoryManager />;
};

export default UserAllPayments;
