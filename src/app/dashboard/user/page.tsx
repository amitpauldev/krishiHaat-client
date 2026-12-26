import type { Metadata } from "next";
import { UserOverview } from "@/features/user-dashboard/overview";

export const metadata: Metadata = {
	title: "Overview",
};

const UserDashboard = () => {
	return <UserOverview />;
};

export default UserDashboard;
