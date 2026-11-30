import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

/**
 * CSS-only replacement for the framer-motion crossfade this used to do.
 * Simplified from a true exit/enter overlap to a single fade-in of the
 * new text (no second DOM node kept alive during exit) — same blur/offset
 * language as the rest of the site's entrance animations, without
 * pulling framer-motion into every text block on the page.
 */
export function LanguageReveal({
	children,
	className,
	inline = false,
	suppressHydrationWarning = false,
}: {
	children: ReactNode;
	className?: string;
	inline?: boolean;
	/** For content that's legitimately visitor-environment-dependent (e.g.
	 * derived from the visitor's own timezone), which will always differ
	 * from the prerendered snapshot's build-time value. */
	suppressHydrationWarning?: boolean;
}) {
	const { i18n } = useTranslation();
	const [visible, setVisible] = useState(true);
	const [instant, setInstant] = useState(false);
	const prevLang = useRef(i18n.language);

	// Phase 1 (before paint): hide the new text with no transition, so it does
	// not flash at full strength. Phase 2 (two frames later): fade it in.
	useLayoutEffect(() => {
		if (prevLang.current === i18n.language) return;
		prevLang.current = i18n.language;
		setInstant(true);
		setVisible(false);
		let second = 0;
		const first = requestAnimationFrame(() => {
			second = requestAnimationFrame(() => {
				setInstant(false);
				setVisible(true);
			});
		});
		return () => {
			cancelAnimationFrame(first);
			cancelAnimationFrame(second);
		};
	}, [i18n.language]);

	return (
		<span
			suppressHydrationWarning={suppressHydrationWarning}
			className={cn(
				className,
				"[transition:opacity_0.2s_ease-out,filter_0.2s_ease-out,transform_0.2s_ease-out]",
			)}
			style={{
				transition: instant ? "none" : undefined,
				display: inline ? "inline-block" : "block",
				opacity: visible ? 1 : 0,
				filter: visible ? "blur(0px)" : "blur(4px)",
				transform: visible ? "translateY(0)" : "translateY(2px)",
			}}
		>
			{children}
		</span>
	);
}
