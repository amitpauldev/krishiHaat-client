const joinedDateFormatter = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "short",
	year: "numeric",
});

export function formatJoinedDate(
	value: string | Date | null | undefined,
): string {
	if (!value) return "—";

	const date = value instanceof Date ? value : new Date(value);
	if (Number.isNaN(date.getTime())) return "—";

	return joinedDateFormatter.format(date);
}
