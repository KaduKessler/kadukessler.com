import { type RefObject, useEffect } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export function useHomeMotion(
	main: RefObject<HTMLElement | null>,
	fluid: boolean,
) {
	const reduced = usePrefersReducedMotion();
	useEffect(() => {
		const root = main.current;
		if (!root) return;
		const source = root.querySelector<HTMLButtonElement>(".origin-logo");
		if (!source) return;
		let distance = 1,
			dx = 0,
			scale = 1,
			docked = false;
		const scroll = () => {
			// Round the last part of the path into a smooth stop at the dock.
			const y = Math.max(0, window.scrollY);
			const cushion = fluid && !reduced ? distance * 0.28 : 0;
			const end = distance + cushion;
			const remaining = Math.max(0, end - y);
			const travel =
				cushion > 0 && remaining < 2 * cushion
					? distance - remaining ** 2 / (4 * cushion)
					: Math.min(y, distance);
			const fraction = travel / distance;
			const progress = reduced
				? Number(fraction > 0.55)
				: fraction * fraction * (3 - 2 * fraction);
			const next = reduced ? fraction > 0.55 : fraction === 1;
			if (next && docked) return;
			docked = next;
			source.style.transform = `translate(${dx * progress}px, ${reduced || next ? 0 : y - travel}px) scale(${1 + (scale - 1) * progress})`;
			root.style.setProperty("--kk-gap", `${40 * (1 - progress)}px`);
			root.toggleAttribute("data-docked", next);
		};
		const measure = () => {
			const target = root.querySelector<SVGSVGElement>(".dock-mark svg");
			if (!target) return;
			const dest = target.getBoundingClientRect();
			source.style.transform = "none";
			const start = source.getBoundingClientRect();
			distance = Math.max(
				1,
				window.scrollY +
					start.top +
					start.height / 2 -
					dest.top -
					dest.height / 2,
			);
			dx = dest.left + dest.width / 2 - start.left - start.width / 2;
			scale = dest.width / start.width;
			docked = false;
			scroll();
		};
		// Recalculate after font loading and desktop/mobile navigation swaps.
		const sizes = new ResizeObserver(measure);
		sizes.observe(source);
		sizes.observe(root);
		const watchNav = new MutationObserver(measure);
		watchNav.observe(root, { childList: true });
		measure();
		window.addEventListener("scroll", scroll, { passive: true });
		window.addEventListener("resize", measure);
		return () => {
			sizes.disconnect();
			watchNav.disconnect();
			window.removeEventListener("scroll", scroll);
			window.removeEventListener("resize", measure);
			root.removeAttribute("data-docked");
			root.style.removeProperty("--kk-gap");
			source.style.removeProperty("transform");
		};
	}, [main, reduced, fluid]);

	useEffect(() => {
		const root = main.current;
		if (!root || reduced) return;
		const preview = root.hasAttribute("data-edition");
		const running = new Set<Animation>();
		const observer = new IntersectionObserver(
			(entries) => {
				let order = 0;
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					observer.unobserve(entry.target);
					if (entry.boundingClientRect.top < 80) continue;
					const animation = entry.target.animate(
						[
							{ opacity: preview ? 0.68 : 0.2, translate: "0 12px" },
							{ opacity: 1, translate: "0 0" },
						],
						{
							duration: preview ? 260 : fluid ? 440 : 380,
							delay: Math.min(order++, 3) * 55,
							easing: "cubic-bezier(.22,.78,.24,1)",
							fill: "backwards",
						},
					);
					running.add(animation);
					animation.onfinish = () => running.delete(animation);
				}
			},
			{ rootMargin: "0px 0px -24px" },
		);
		for (const el of root.querySelectorAll(
			[
				...(preview
					? []
					: [".origin .origin-logo + div", ".origin-bio", ".origin-panel"]),
				"section>h2",
				"#projects section>.grid>div",
				"#about section>div>div",
				"#experience section>div",
				"#education section>div",
				"#stack section>div>div",
				"#contact section>:not(h2)",
				"footer",
			].join(","),
		))
			observer.observe(el);
		return () => {
			observer.disconnect();
			for (const animation of running) animation.cancel();
		};
	}, [main, reduced, fluid]);
}
