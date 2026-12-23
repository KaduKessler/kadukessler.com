import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
	AnimatePresence,
	MotionConfig,
	motion,
	useIsPresent,
} from "motion/react";
import { type ComponentProps, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

export type LightboxImage = {
	src: string;
	alt?: string;
};

function Lightbox({
	images,
	index,
	onIndexChange,
	onClose,
}: {
	images: LightboxImage[];
	index: number;
	onIndexChange: (index: number) => void;
	onClose: () => void;
}) {
	const { t } = useTranslation();
	const closeRef = useRef<HTMLButtonElement>(null);
	const touchStartX = useRef<number | null>(null);
	const image = images[index];
	const total = images.length;
	const hasMany = total > 1;
	const present = useIsPresent();

	const step = useCallback(
		(direction: 1 | -1) => {
			if (total > 1) onIndexChange((index + direction + total) % total);
		},
		[index, total, onIndexChange],
	);

	// Move focus into the dialog and give it back to the trigger as it starts to
	// close, not when it is gone.
	useEffect(() => {
		if (!present) return;
		const trigger = document.activeElement as HTMLElement | null;
		closeRef.current?.focus();
		return () => trigger?.focus();
	}, [present]);

	useEffect(() => {
		if (!present) return;
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
			if (e.key === "ArrowRight") step(1);
			if (e.key === "ArrowLeft") step(-1);
			// Keep focus inside the dialog, going around its buttons.
			if (e.key === "Tab") {
				e.preventDefault();
				const buttons = [
					...(closeRef.current?.parentElement?.querySelectorAll("button") ??
						[]),
				];
				const at = buttons.findIndex((b) => b === document.activeElement);
				const next = at < 0 ? 0 : at + (e.shiftKey ? -1 : 1);
				buttons.at(next % buttons.length)?.focus();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onClose, step, present]);

	return (
		<motion.div
			role="dialog"
			aria-modal="true"
			aria-label={image.alt || t("common.enlargedImage")}
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			onClick={onClose}
			onTouchStart={(e) => {
				touchStartX.current = e.touches[0]?.clientX ?? null;
			}}
			onTouchEnd={(e) => {
				const start = touchStartX.current;
				touchStartX.current = null;
				const end = e.changedTouches[0]?.clientX;
				if (start === null || end === undefined) return;
				const delta = end - start;
				if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
			}}
			inert={!present}
			className="fixed inset-0 z-100 flex cursor-zoom-out items-center justify-center bg-background/95 p-4 backdrop-blur-sm sm:p-10"
		>
			<button
				ref={closeRef}
				type="button"
				onClick={onClose}
				className="absolute top-6 right-6 rounded-full border border-border bg-card p-2.5 text-muted-foreground transition-colors hover:text-foreground"
				aria-label={t("common.close")}
			>
				<X className="size-5" />
			</button>
			{hasMany && (
				<>
					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							step(-1);
						}}
						className="absolute bottom-6 left-4 z-10 rounded-full border border-border bg-card p-2.5 text-muted-foreground transition-colors hover:text-foreground sm:top-1/2 sm:bottom-auto sm:left-6 sm:-translate-y-1/2"
						aria-label={t("common.previousImage")}
					>
						<ChevronLeft className="size-5" />
					</button>
					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							step(1);
						}}
						className="absolute right-4 bottom-6 z-10 rounded-full border border-border bg-card p-2.5 text-muted-foreground transition-colors hover:text-foreground sm:top-1/2 sm:right-6 sm:bottom-auto sm:-translate-y-1/2"
						aria-label={t("common.nextImage")}
					>
						<ChevronRight className="size-5" />
					</button>
					<span
						aria-live="polite"
						className="absolute top-7 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card/90 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur-md"
					>
						{index + 1} / {total}
					</span>
				</>
			)}
			<motion.img
				key={image.src}
				initial={{ scale: 0.97, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				exit={{ scale: 0.97, opacity: 0 }}
				transition={{ type: "spring", damping: 26, stiffness: 300 }}
				src={image.src}
				alt={image.alt ?? ""}
				className={cn(
					"cursor-default rounded-lg object-contain shadow-2xl",
					hasMany
						? "max-h-[calc(100dvh-13rem)] max-w-full sm:max-h-[80vh] sm:max-w-[calc(100%-9rem)]"
						: "max-h-full max-w-full",
				)}
				onClick={(e) => e.stopPropagation()}
			/>
			{image.alt && (
				<motion.p
					initial={{ opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: 8 }}
					className={cn(
						"absolute left-1/2 -translate-x-1/2 rounded-full border border-border bg-card/90 px-4 py-2 text-center text-xs text-muted-foreground backdrop-blur-md",
						hasMany
							? "bottom-6 w-max max-w-[calc(100%-9rem)] sm:bottom-8 sm:w-auto sm:max-w-xl"
							: "bottom-8 max-w-xl",
					)}
				>
					{image.alt}
				</motion.p>
			)}
		</motion.div>
	);
}

function ProjectLightboxInner({
	images,
	index,
	onIndexChange,
	onClose,
}: {
	images: LightboxImage[] | null;
	index: number;
	onIndexChange: (index: number) => void;
	onClose: () => void;
}) {
	return (
		<AnimatePresence>
			{images?.[index] && (
				<Lightbox
					images={images}
					index={index}
					onIndexChange={onIndexChange}
					onClose={onClose}
				/>
			)}
		</AnimatePresence>
	);
}

/** Motion drops transforms (keeps opacity) when the visitor prefers less motion. */
export function ProjectLightbox(
	props: ComponentProps<typeof ProjectLightboxInner>,
) {
	return (
		<MotionConfig reducedMotion="user">
			<ProjectLightboxInner {...props} />
		</MotionConfig>
	);
}
