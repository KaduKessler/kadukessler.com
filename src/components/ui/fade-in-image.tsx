import { useEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function FadeInImage({
	src,
	alt,
	containerClassName = "min-h-[220px]",
	imgClassName,
	priority = false,
	onError,
}: {
	src: string;
	alt: string;
	containerClassName?: string;
	imgClassName?: string;
	priority?: boolean;
	/** Called when the file cannot be loaded, so the parent can show a fallback. */
	onError?: () => void;
}) {
	const [loaded, setLoaded] = useState(false);
	const visible = priority || loaded;
	const imgRef = useRef<HTMLImageElement>(null);

	// A prerendered <img> can fail before React attaches onError; catch that here.
	// biome-ignore lint/correctness/useExhaustiveDependencies: runs once on mount
	useEffect(() => {
		const img = imgRef.current;
		if (img?.complete && img.naturalWidth === 0 && img.currentSrc) onError?.();
	}, []);

	return (
		<div className={cn("relative w-full", containerClassName)}>
			{/* Always mounted (visibility toggled via class, not conditional
			render): the prerender snapshot (scripts/prerender.mjs) captures
			the page after the real image has already loaded, so a client-only
			`{!loaded && <Skeleton />}` bakes in two different DOM shapes
			(skeleton present vs. absent) depending on prerender timing —
			a guaranteed hydration mismatch on every fresh mount, since
			hydration always starts from `loaded: false`. */}
			<Skeleton
				className={cn(
					"prerender-skeleton absolute inset-0 rounded-none transition-opacity duration-300 ease-out",
					visible ? "pointer-events-none opacity-0" : "opacity-100",
				)}
			/>
			<img
				ref={imgRef}
				src={src}
				alt={alt}
				onError={onError}
				loading={priority ? "eager" : "lazy"}
				fetchPriority={priority ? "high" : undefined}
				onLoad={() => setLoaded(true)}
				className={cn(
					imgClassName,
					"prerender-image transition-[opacity,transform] duration-300 ease-out",
					visible ? "scale-100 opacity-100" : "scale-105 opacity-0",
				)}
			/>
		</div>
	);
}
