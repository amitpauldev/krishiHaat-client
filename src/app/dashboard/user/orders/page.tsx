import type { Metadata } from "next";
import { MyOrdersManager } from "@/features/user-dashboard/my-orders";

export const metadata: Metadata = {
	title: "My Orders",
};

const UserOrdersPage = () => {
	return <MyOrdersManager />;
};

export default UserOrdersPage;
