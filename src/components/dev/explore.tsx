import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import "./explore.css";

export function Ambient() {
	const ref = useRef<HTMLDivElement>(null);
	const reduced = usePrefersReducedMotion();
	useEffect(() => {
		const dots = ref.current;
		if (!dots) return;
		const move = (e: PointerEvent) => {
			if (e.pointerType !== "mouse" || reduced) return;
			dots.style.setProperty("--x", `${e.clientX}px`);
			dots.style.setProperty("--y", `${e.clientY}px`);
			dots.style.opacity = "1";
		};
		const hide = () => {
			dots.style.opacity = "0";
		};
		window.addEventListener("pointermove", move);
		document.addEventListener("pointerleave", hide);
		return () => {
			window.removeEventListener("pointermove", move);
			document.removeEventListener("pointerleave", hide);
			hide();
		};
	}, [reduced]);
	return <div ref={ref} className="ambient" aria-hidden="true" />;
}
