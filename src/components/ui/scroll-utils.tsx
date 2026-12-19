import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { scrollBehavior } from "@/lib/scroll";
import { useDelayedUnmount } from "@/lib/use-delayed-unmount";
import { useTouchHaptics } from "@/lib/use-touch-haptics";

function useScrollYProgress() {
	const [progress, setProgress] = useState(0);

	useEffect(() => {
		let raf = 0;
		const update = () => {
			const scrollable =
				document.documentElement.scrollHeight - window.innerHeight;
			setProgress(
				scrollable > 0
					? Math.max(0, Math.min(1, window.scrollY / scrollable))
					: 0,
			);
		};
		const onScroll = () => {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(update);
		};
		update();
		const size = new ResizeObserver(onScroll);
		size.observe(document.body);
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			size.disconnect();
			window.removeEventListener("resize", onScroll);
			cancelAnimationFrame(raf);
		};
	}, []);

	return progress;
}

export function ScrollProgress() {
	const progress = useScrollYProgress();

	return (
		<div
			className="fixed top-0 left-0 right-0 z-60 h-0.5 origin-left bg-foreground/50 [transition:transform_0.1s_linear]"
			style={{
				transform: `scaleX(${progress})`,
			}}
		/>
	);
}

export function BackToTop() {
	const { t } = useTranslation();
	const { triggerTap } = useTouchHaptics();
	const [isVisible, setIsVisible] = useState(false);
	const mounted = useDelayedUnmount(isVisible, 200);
	// The node mounts hidden, then flips on the next frame so the entrance
	// transition actually plays instead of the button popping in.
	const [entered, setEntered] = useState(false);

	useEffect(() => {
		if (!isVisible) {
			setEntered(false);
			return;
		}
		const id = requestAnimationFrame(() => setEntered(true));
		return () => cancelAnimationFrame(id);
	}, [isVisible]);

	useEffect(() => {
		// A page can carry its own way back to the top (marked with
		// data-back-to-top); while it is on screen this button would be a
		// second copy of it, so it steps aside.
		let pageLinkInView = false;
		const update = () => setIsVisible(window.scrollY > 400 && !pageLinkInView);
		const pageLink = document.querySelector("[data-back-to-top]");
		const observer = pageLink
			? new IntersectionObserver(([entry]) => {
					pageLinkInView = entry.isIntersecting;
					update();
				})
			: null;
		if (pageLink) observer?.observe(pageLink);
		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => {
			observer?.disconnect();
			window.removeEventListener("scroll", update);
		};
	}, []);

	const scrollToTop = () => {
		triggerTap?.();
		window.scrollTo({
			top: 0,
			behavior: scrollBehavior(),
		});
	};

	if (!mounted) return null;

	return (
		<div
			className="fixed right-6 bottom-6 z-40 [transition:opacity_0.2s_ease-out,transform_0.2s_ease-out]"
			style={{
				pointerEvents: isVisible ? "auto" : "none",
				opacity: entered ? 1 : 0,
				transform: entered
					? "translateY(0) scale(1)"
					: "translateY(20px) scale(0.9)",
			}}
		>
			<button
				type="button"
				tabIndex={isVisible ? 0 : -1}
				onClick={scrollToTop}
				className="flex size-10 items-center justify-center rounded-full border border-border bg-background/60 text-muted-foreground backdrop-blur-md transition-[color,border-color,scale] hover:border-foreground/20 hover:text-foreground active:scale-95"
				aria-label={t("common.backToTop")}
			>
				<ArrowUp className="size-4" />
			</button>
		</div>
	);
}
