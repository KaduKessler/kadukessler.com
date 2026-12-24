import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useCopy } from "./copy";

/** The technical details as a path: what happens first, next and last. */
export function Path({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<>
			<h3>{title}</h3>
			<ol>{children}</ol>
		</>
	);
}

export function Step({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<li>
			<h4>{title}</h4>
			<div>{children}</div>
		</li>
	);
}

/** A measurement before and after, with what was measured. */
export function Change({
	from,
	to,
	children,
}: {
	from: string;
	to: string;
	children: ReactNode;
}) {
	const l = useCopy();
	return (
		<p className="case-change">
			<span>{from}</span>
			<ArrowRight size={16} role="img" aria-label={l("para", "to")} />
			<strong>{to}</strong>
			<small>{children}</small>
		</p>
	);
}
