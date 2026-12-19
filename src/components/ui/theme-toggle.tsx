import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { applyTheme, runThemeTransition } from "@/lib/theme-transition";
import { useTouchHaptics } from "@/lib/use-touch-haptics";

const readTheme = () =>
	document.documentElement.classList.contains("dark") ? "dark" : "light";

export function ThemeToggle() {
	const { t } = useTranslation();
	const [theme, setTheme] = useState<"dark" | "light">(() =>
		typeof window === "undefined" ? "dark" : readTheme(),
	);

	const { triggerTap } = useTouchHaptics();

	// The <html> class is the source of truth (the /lab page can change it
	// too), so follow it instead of owning the state.
	useEffect(() => {
		setTheme(readTheme());
		const observer = new MutationObserver(() => setTheme(readTheme()));
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"],
		});
		return () => observer.disconnect();
	}, []);

	const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
		triggerTap?.();
		const rect = event.currentTarget.getBoundingClientRect();

		runThemeTransition(
			() => applyTheme(readTheme() === "dark" ? "light" : "dark"),
			{
				x: rect.left + rect.width / 2,
				y: rect.top + rect.height / 2,
			},
			event.detail === 0 || event.currentTarget.closest("[data-subtle]")
				? "instant"
				: undefined,
		);
	};

	return (
		<button
			type="button"
			onClick={toggleTheme}
			className="group relative flex size-8 cursor-pointer after:absolute after:-inset-1.5 after:content-[''] items-center justify-center rounded-lg text-muted-foreground transition-[color,background-color,scale] hover:bg-muted hover:text-foreground active:scale-95"
			aria-label={t("common.toggleTheme")}
		>
			{/* suppressHydrationWarning: theme reads the live <html> class, which
			the prerendered snapshot baked in from whatever the build-time
			puppeteer session defaulted to — legitimately differs from a real
			visitor's actual preference. */}
			<div
				suppressHydrationWarning
				style={{
					transform: `rotate(${theme === "dark" ? 0 : 90}deg) scale(${theme === "dark" ? 1 : 0.9})`,
					opacity: theme === "dark" ? 1 : 0,
				}}
				className="absolute group-focus-visible:transition-none [transition:transform_0.25s_ease-out,opacity_0.2s_ease-out]"
			>
				<Moon className="size-4" />
			</div>
			<div
				suppressHydrationWarning
				style={{
					transform: `rotate(${theme === "light" ? 0 : -90}deg) scale(${theme === "light" ? 1 : 0.9})`,
					opacity: theme === "light" ? 1 : 0,
				}}
				className="absolute group-focus-visible:transition-none [transition:transform_0.25s_ease-out,opacity_0.2s_ease-out]"
			>
				<Sun className="size-4" />
			</div>
		</button>
	);
}
