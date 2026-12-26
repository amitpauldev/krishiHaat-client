import {
	Table,
	TableHeader,
	TableHead,
	TableBody,
	TableRow,
	TableCell,
} from "@/components/ui/table";
import type { PaymentRecord } from "@/features/payments";
import { TransactionId } from "@/features/user-dashboard/payment-history/transaction-id";
import { formatTaka } from "@/features/user-dashboard/overview/overview-utils";
import { labels } from "./transaction-utils";

const styles = {
	VALID: "border-brand/15 bg-secondary text-brand",
	FAILED: "border-rose-200 bg-rose-50 text-rose-700",
	CANCELLED: "border-amber-200 bg-amber-50 text-amber-800",
};
const dateFormatter = new Intl.DateTimeFormat("en-BD", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "Asia/Dhaka",
});

export function TransactionsTable({ rows }: { rows: PaymentRecord[] }) {
	return (
		<Table
			aria-label="SSLCommerz transactions"
			className="text-xs max-xl:block"
		>
			<TableHeader className="bg-secondary/70 max-xl:sr-only">
				<TableRow>
					{[
						"Transaction ID",
						"Buyer",
						"Operator",
						"Crop",
						"Amount",
						"Method",
						"Status",
						"Date",
					].map((label) => (
						<TableHead
							key={label}
							className="h-12 px-3 font-semibold text-muted-foreground"
						>
							{label}
						</TableHead>
					))}
				</TableRow>
			</TableHeader>
			<TableBody className="max-xl:block">
				{rows.map((row) => (
					<TableRow
						key={row._id}
						className="hover:bg-secondary/25 max-xl:grid max-xl:grid-cols-[minmax(0,1fr)_auto] max-xl:gap-3 max-xl:p-5 [&>td]:p-0 xl:[&>td]:px-3 xl:[&>td]:py-3"
					>
						<TableCell className="min-w-0">
							<TransactionId value={row.tranId} className="xl:max-w-36" />
						</TableCell>
						<TableCell className="whitespace-normal wrap-anywhere max-xl:col-span-2 xl:w-[16%]">
							<span className="mr-2 text-muted-foreground xl:hidden">
								Buyer
							</span>
							{row.buyerEmail}
						</TableCell>
						<TableCell className="whitespace-normal wrap-anywhere max-xl:col-span-2 xl:w-[16%]">
							<span className="mr-2 text-muted-foreground xl:hidden">
								Operator
							</span>
							{row.operatorEmail}
						</TableCell>
						<TableCell className="whitespace-normal wrap-anywhere">
							<span className="block text-muted-foreground xl:hidden">
								Crop
							</span>
							{row.cropName}
						</TableCell>
						<TableCell className="font-semibold tabular-nums">
							<span className="block font-normal text-muted-foreground xl:hidden">
								Amount
							</span>
							{formatTaka(row.amount)}
						</TableCell>
						<TableCell className="whitespace-normal wrap-anywhere">
							<span className="block text-muted-foreground xl:hidden">
								Method
							</span>
							{row.cardType?.trim() || "—"}
						</TableCell>
						<TableCell className="max-xl:col-start-2 max-xl:row-start-1 max-xl:justify-self-end">
							<span
								className={`inline-flex rounded-full border px-2.5 py-1 font-medium ${styles[row.status]}`}
							>
								{labels[row.status]}
							</span>
						</TableCell>
						<TableCell>
							<span className="block text-muted-foreground xl:hidden">
								Date
							</span>
							<time dateTime={row.createdAt}>
								{dateFormatter.format(new Date(row.createdAt))}
							</time>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
}
