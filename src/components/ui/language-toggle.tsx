import { Languages } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useTouchHaptics } from "@/lib/use-touch-haptics";

export function LanguageToggle() {
	const { i18n, t } = useTranslation();
	const { triggerTap } = useTouchHaptics();
	const currentLang = i18n.language.startsWith("en") ? "EN" : "PT";
	const [entered, setEntered] = useState(true);
	const prevLang = useRef(currentLang);

	const [instant, setInstant] = useState(false);

	// Hide the new label instantly (before paint), then slide it in.
	useLayoutEffect(() => {
		if (prevLang.current === currentLang) return;
		prevLang.current = currentLang;
		setInstant(true);
		setEntered(false);
		let second = 0;
		const first = requestAnimationFrame(() => {
			second = requestAnimationFrame(() => {
				setInstant(false);
				setEntered(true);
			});
		});
		return () => {
			cancelAnimationFrame(first);
			cancelAnimationFrame(second);
		};
	}, [currentLang]);

	const toggleLanguage = () => {
		triggerTap?.();
		const nextLang = i18n.language.startsWith("en") ? "pt" : "en";
		i18n.changeLanguage(nextLang);
	};

	return (
		<button
			type="button"
			onClick={toggleLanguage}
			className="group relative flex h-8 min-w-14 cursor-pointer after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] items-center justify-between rounded-lg px-2 text-muted-foreground transition-[color,background-color,border-color,scale] hover:bg-muted hover:text-foreground active:scale-95 border border-transparent hover:border-border/40"
			aria-label={`${currentLang}: ${t("common.toggleLanguage")}`}
		>
			<Languages
				aria-hidden="true"
				className="size-3.5 opacity-50 group-hover:opacity-100 transition-opacity"
			/>
			<div className="relative h-4 w-6 overflow-hidden">
				<span
					style={{
						transition: instant ? "none" : undefined,
						transform: `translateY(${entered ? 0 : 10}px)`,
						opacity: entered ? 1 : 0,
					}}
					className="absolute inset-0 flex items-center justify-end text-[11px] font-medium [transition:transform_0.25s_ease-out,opacity_0.2s_ease-out]"
				>
					{currentLang}
				</span>
			</div>
		</button>
	);
}
