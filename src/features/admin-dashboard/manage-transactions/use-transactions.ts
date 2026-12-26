import { useEffect, useState } from "react";
import { getAllPayments, type PaymentRecord } from "@/features/payments";
import { getAccessToken } from "../manage-crops/get-access-token";

export function useTransactions() {
	const [rows, setRows] = useState<PaymentRecord[]>();
	const [error, setError] = useState("");
	const [attempt, setAttempt] = useState(0);
	useEffect(() => {
		let current = true;
		getAccessToken()
			.then(getAllPayments)
			.then(({ data }) => {
				if (current) setRows(data);
			})
			.catch((reason) => {
				if (current)
					setError(
						reason instanceof Error
							? reason.message
							: "Unable to load transactions.",
					);
			});
		return () => {
			current = false;
		};
	}, [attempt]);
	return {
		rows,
		error,
		retry: () => {
			setError("");
			setAttempt((n) => n + 1);
		},
	};
}
