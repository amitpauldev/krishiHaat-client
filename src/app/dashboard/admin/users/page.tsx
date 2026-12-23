import type { Metadata } from "next";
import { UsersManager } from "@/features/admin-dashboard/manage-users";

export const metadata: Metadata = {
	title: "Manage Users",
};

const AdminUsersPage = () => {
	return <UsersManager />;
};

export default AdminUsersPage;
