import { Check, Copy } from "lucide-react";
import { type RefObject, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

export type CopyStatus = "" | "ok" | "error";

const RESET_MS = 2000;

/**
 * Copies an address and reports the result for a short while. When the
 * clipboard is unavailable it selects the address so it can be copied by hand.
 */
export function useCopyEmail(
	email: string,
	address?: RefObject<HTMLElement | null>,
) {
	const [status, setStatus] = useState<CopyStatus>("");
	const reset = useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(() => () => clearTimeout(reset.current), []);

	// Every copy restarts the timer, so a second click near the end still
	// shows the confirmation for the full time.
	function show(next: CopyStatus) {
		clearTimeout(reset.current);
		setStatus(next);
		reset.current = setTimeout(() => setStatus(""), RESET_MS);
	}

	async function copy() {
		try {
			await navigator.clipboard.writeText(email);
			show("ok");
		} catch {
			if (address?.current) {
				window.getSelection()?.selectAllChildren(address.current);
			}
			show("error");
		}
	}

	return { status, copy };
}

export function CopyEmailButton({
	status,
	onCopy,
	className,
}: {
	status: CopyStatus;
	onCopy: () => void;
	className?: string;
}) {
	const { t } = useTranslation();
	return (
		<button
			type="button"
			onClick={onCopy}
			data-status={status || undefined}
			className={cn("copy-email", className)}
			title={t("common.copyEmailAction")}
			aria-label={t("common.copyEmailAction")}
		>
			{/* Both icons stay mounted so the swap is a transition that can
			    reverse from wherever it is. */}
			<Copy aria-hidden data-shown={status !== "ok" || undefined} />
			<Check aria-hidden data-shown={status === "ok" || undefined} />
		</button>
	);
}

/** The result as text: visible where there is room, read aloud everywhere. */
export function CopyEmailStatus({
	status,
	visible = false,
	className,
}: {
	status: CopyStatus;
	visible?: boolean;
	className?: string;
}) {
	const { t } = useTranslation();
	const text =
		status === "ok"
			? t("common.copied")
			: status === "error"
				? t("common.copyEmailFallback")
				: "";
	return (
		<span role="status" className={cn(!visible && "sr-only", className)}>
			{text}
		</span>
	);
}
