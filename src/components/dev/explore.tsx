import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import "./explore.css";

export function Ambient({ active }: { active: boolean }) {
	const ref = useRef<HTMLDivElement>(null);
	const reduced = usePrefersReducedMotion();
	useEffect(() => {
		const dots = ref.current;
		if (!dots || !active || reduced) return;
		const hide = () => {
			dots.style.opacity = "0";
		};
		const move = (e: PointerEvent) => {
			if (e.pointerType !== "mouse") {
				hide();
				return;
			}
			dots.style.setProperty("--x", `${e.clientX}px`);
			dots.style.setProperty("--y", `${e.clientY}px`);
			dots.style.opacity = "1";
		};
		window.addEventListener("pointermove", move, { passive: true });
		document.addEventListener("pointerleave", hide);
		return () => {
			window.removeEventListener("pointermove", move);
			document.removeEventListener("pointerleave", hide);
			hide();
		};
	}, [active, reduced]);
	return <div ref={ref} className="ambient" aria-hidden="true" />;
}
