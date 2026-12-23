import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function CaseDetails({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<details className="case-details">
			<summary>
				{title}
				<ChevronDown size={20} aria-hidden />
			</summary>
			{children}
		</details>
	);
}
