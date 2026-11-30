import {
	BriefcaseBusiness,
	Check,
	Clock3,
	Copy,
	Github,
	Mail,
	MapPin,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { LanguageReveal } from "@/components/ui/language-reveal";
import { SectionReveal } from "@/components/ui/section-reveal";
import { useToast } from "@/components/ui/toast";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useTouchHaptics } from "@/lib/use-touch-haptics";

const SANTA_MARIA_CLOCK = new Intl.DateTimeFormat("pt-BR", {
	timeZone: "America/Sao_Paulo",
	hour: "2-digit",
	minute: "2-digit",
	hour12: false,
});
const offsetFormatters = new Map<string, Intl.DateTimeFormat>();

/** rAF-throttled scroll progress (0..1) over `distance` px, no motion lib. */
function useScrollProgress(distance: number) {
	const [progress, setProgress] = useState(0);

	useEffect(() => {
		let raf = 0;
		const update = () => {
			setProgress(Math.min(1, Math.max(0, window.scrollY / distance)));
		};
		const onScroll = () => {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			cancelAnimationFrame(raf);
		};
	}, [distance]);

	return progress;
}

export function Hero() {
	const { t, i18n } = useTranslation();
	const { triggerTap } = useTouchHaptics();
	const { showToast } = useToast();
	const shouldReduceMotion = usePrefersReducedMotion();

	// Transformações sincronizadas com o scroll (0 a 100px)
	const logoScrollT = useScrollProgress(80);
	const textScrollT = useScrollProgress(100);
	const logoOpacity = 1 - logoScrollT;
	const logoScale = 1 - 0.2 * logoScrollT;
	const textX = -76 * textScrollT; // 60px (logo) + 16px (gap)

	const taglines = ["Full-Stack Developer", ".NET + React", "Above and Beyond"];
	const [activeTagline, setActiveTagline] = useState(0);
	const [taglineVisible, setTaglineVisible] = useState(true);
	// Real value from the first render: the prerendered snapshot
	// (scripts/prerender.mjs) waits for render-event, which fires after
	// mount, so it always captures a real ticking clock too, not a blank
	// placeholder. A null-then-fill pattern would just swap one hydration
	// mismatch for another (placeholder vs. the snapshot's real time).
	// suppressHydrationWarning on the displayed span below is the correct
	// tool for "this will legitimately differ by a few seconds."
	const [now, setNow] = useState(() => new Date());
	const [copied, setCopied] = useState(false);
	const copiedTimer = useRef<number | undefined>(undefined);

	useEffect(() => () => window.clearTimeout(copiedTimer.current), []);

	const handleCopyEmail = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		navigator.clipboard
			.writeText("kadukessler@gmail.com")
			.then(() => {
				setCopied(true);
				triggerTap?.();
				showToast(t("common.copyEmail"));
				window.clearTimeout(copiedTimer.current);
				copiedTimer.current = window.setTimeout(() => setCopied(false), 2000);
			})
			.catch(() => {
				triggerTap?.();
			});
	};

	useEffect(() => {
		if (shouldReduceMotion) return;
		const intervalId = window.setInterval(() => {
			setTaglineVisible(false);
		}, 3000);
		return () => window.clearInterval(intervalId);
	}, [shouldReduceMotion]);

	useEffect(() => {
		// Swap the text only once it's faded out, then fade the new text back
		// in — swapping first (the old activeTagline-driven effect) changed
		// the text before the fade ran, so the crossfade never had anything
		// to animate.
		if (taglineVisible) return;
		const timeoutId = window.setTimeout(() => {
			setActiveTagline((previous) => (previous + 1) % taglines.length);
			setTaglineVisible(true);
		}, 280);
		return () => window.clearTimeout(timeoutId);
	}, [taglineVisible, taglines.length]);

	useEffect(() => {
		const timerId = window.setInterval(() => setNow(new Date()), 15000);
		return () => window.clearInterval(timerId);
	}, []);

	const santaMariaTime = SANTA_MARIA_CLOCK.format(now);

	const getUtcOffsetMinutes = (timeZone: string, date: Date) => {
		let formatter = offsetFormatters.get(timeZone);
		if (!formatter) {
			formatter = new Intl.DateTimeFormat("en-US", {
				timeZone,
				timeZoneName: "shortOffset",
			});
			offsetFormatters.set(timeZone, formatter);
		}
		const offsetToken = formatter
			.formatToParts(date)
			.find((part) => part.type === "timeZoneName")?.value;
		if (!offsetToken) return 0;
		const match = offsetToken.match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/);
		if (!match) return 0;
		const sign = match[1] === "+" ? 1 : -1;
		const hours = Number(match[2]);
		const minutes = Number(match[3] ?? "0");
		return sign * (hours * 60 + minutes);
	};

	const isPortuguese = i18n.language.startsWith("pt");
	const santaOffset = getUtcOffsetMinutes("America/Sao_Paulo", now);
	const userOffset = -now.getTimezoneOffset();
	const diffMinutes = santaOffset - userOffset;
	const absDiffHours = Math.abs(diffMinutes / 60);
	const diffHoursLabel = Number.isInteger(absDiffHours)
		? String(absDiffHours)
		: absDiffHours.toFixed(1).replace(".", isPortuguese ? "," : ".");
	const timezoneHint =
		diffMinutes === 0
			? t("hero.timezoneHint")
			: diffMinutes > 0
				? `${diffHoursLabel}${t("hero.ahead")}`
				: `${diffHoursLabel}${t("hero.behind")}`;

	return (
		<SectionReveal immediate>
			<section className="flex flex-col gap-6">
				<div className="flex flex-col gap-3">
					<div className="flex items-start gap-4 sm:gap-5">
						<div
							style={{
								opacity: logoOpacity,
								transform: `scale(${logoScale})`,
								// Scroll-driven: only the shadow may ease, the scale must track 1:1.
								transition: "box-shadow 0.3s ease-out",
							}}
							className="card-elevated relative mt-0.5 flex size-15 shrink-0 items-center justify-center rounded-2xl border border-border bg-card p-3 sm:size-16"
						>
							<img
								src="/images/kadu_logo_white.svg"
								alt=""
								width={28}
								height={28}
								className="hidden h-7 w-auto dark:block sm:h-8"
							/>
							<img
								src="/images/kadu_logo.svg"
								alt=""
								width={28}
								height={28}
								className="block h-7 w-auto dark:hidden sm:h-8"
							/>
						</div>

						<div
							style={{ transform: `translateX(${textX}px)` }}
							className="flex min-w-0 flex-col gap-1.5 sm:gap-2.5"
						>
							<h1 className="text-3xl font-semibold tracking-tight sm:text-[2.6rem]">
								Kadu Kessler
							</h1>
							<p className="min-h-5 font-mono text-sm text-muted-foreground">
								{/* The prerender snapshot (scripts/prerender.mjs) captures
							the page up to 3s after mount, racing this same-length
							3s rotation interval — the snapshot can bake in whichever
							tagline had already rotated in by then, while a fresh
							hydration always starts at index 0. suppressHydrationWarning
							lets the client's real value win instead of throwing. */}
								<span
									suppressHydrationWarning
									style={{
										opacity: taglineVisible ? 1 : 0,
										// Also gated by visibility (not opacity alone): axe's
										// color-contrast check only respects visibility/display,
										// not computed opacity, so a Lighthouse/axe scan landing
										// mid-fade sees opacity:0 text as "visible" and flags it
										// for insufficient contrast. Delaying the hide until the
										// fade-out finishes (and showing instantly on fade-in)
										// keeps the animation identical while fixing that.
										visibility: taglineVisible ? "visible" : "hidden",
										filter: taglineVisible ? "blur(0px)" : "blur(1px)",
										transform: taglineVisible
											? "translateY(0)"
											: "translateY(4px)",
										transition: `opacity 0.28s ease-out, filter 0.28s ease-out, transform 0.28s ease-out, visibility 0s linear ${taglineVisible ? "0s" : "0.28s"}`,
									}}
									className="inline-block"
								>
									{taglines[activeTagline]}
								</span>
							</p>
						</div>
					</div>

					<LanguageReveal className="max-w-lg text-sm leading-relaxed text-foreground/80 sm:ml-21">
						{t("hero.introduction")}
					</LanguageReveal>
				</div>

				<div className="card-elevated rounded-xl border border-border bg-card p-3 sm:p-4">
					<div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
						<div className="flex items-center gap-2.5">
							<div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
								<Github className="size-3.5 text-muted-foreground" />
							</div>
							<div className="flex min-w-0 flex-col">
								<span className="text-[11px] font-normal leading-none text-muted-foreground">
									GitHub
								</span>
								<a
									href="https://github.com/kadukessler"
									target="_blank"
									rel="noopener noreferrer"
									onClick={triggerTap}
									className="hero-link mt-1 inline-block text-[13px] font-medium text-foreground"
								>
									KaduKessler
								</a>
							</div>
						</div>

						<div className="group flex items-center gap-2.5">
							<div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
								<Mail className="size-3.5 text-muted-foreground" />
							</div>
							<div className="min-w-0 flex-1">
								<span className="text-[11px] font-normal leading-none text-muted-foreground">
									Email
								</span>
								<a
									href="mailto:kadukessler@gmail.com"
									onClick={triggerTap}
									className="hero-link mt-1 block break-all text-[13px] font-medium text-foreground"
								>
									kadukessler@gmail.com
								</a>
							</div>
							<button
								type="button"
								onClick={handleCopyEmail}
								className="relative ml-auto flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,border-color,opacity,translate,scale] hover:border-foreground/20 hover:bg-background hover:text-foreground after:absolute after:-inset-2 after:content-[''] active:scale-95 md:translate-x-1 md:opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100"
								title={t("common.copyEmailAction")}
								aria-label={t("common.copyEmailAction")}
							>
								<span className="relative size-3">
									<Copy
										className="absolute inset-0 size-3 [transition:opacity_0.15s_ease-out,transform_0.15s_ease-out]"
										style={{
											opacity: copied ? 0 : 1,
											transform: copied ? "scale(0.6)" : "scale(1)",
										}}
									/>
									<Check
										className="absolute inset-0 size-3 text-emerald-500 [transition:opacity_0.15s_ease-out,transform_0.15s_ease-out]"
										style={{
											opacity: copied ? 1 : 0,
											transform: copied ? "scale(1)" : "scale(0.6)",
										}}
									/>
								</span>
							</button>
						</div>

						<div className="flex items-center gap-2.5">
							<div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
								<BriefcaseBusiness className="size-3.5 text-muted-foreground" />
							</div>
							<div className="flex min-w-0 flex-col">
								<span className="text-[11px] font-normal leading-none text-muted-foreground">
									<LanguageReveal inline>
										{t("hero.currentRole")}
									</LanguageReveal>
								</span>
								{/* Home scrolls smoothly to the hash (see useEffect in home.tsx). */}
								<Link
									to="/#experience"
									onClick={triggerTap}
									className="hero-link mt-1 inline-block text-[13px] font-medium text-foreground"
								>
									{t("hero.currentRoleValue")}
								</Link>
								<span className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
									{t("hero.currentRoleWhere")}
								</span>
							</div>
						</div>

						<div className="flex items-center gap-2.5">
							<div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
								<MapPin className="size-3.5 text-muted-foreground" />
							</div>
							<div className="flex min-w-0 flex-col">
								<span className="text-[11px] font-normal leading-none text-muted-foreground">
									<LanguageReveal inline>{t("hero.location")}</LanguageReveal>
								</span>
								<a
									href="https://maps.google.com/?q=Santa+Maria,+RS"
									target="_blank"
									rel="noopener noreferrer"
									onClick={triggerTap}
									className="hero-link mt-1 inline-block text-[13px] font-medium text-foreground"
								>
									Santa Maria, RS
								</a>
							</div>
						</div>

						<div className="flex items-center gap-2.5 sm:col-span-2">
							<div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
								<Clock3 className="size-3.5 text-muted-foreground" />
							</div>
							<div className="flex flex-col min-w-0">
								<span className="text-[11px] font-normal leading-none text-muted-foreground">
									<LanguageReveal inline>{t("hero.localTime")}</LanguageReveal>
								</span>
								<div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] font-medium tabular-nums text-foreground">
									<span suppressHydrationWarning>{santaMariaTime}</span>
									<span className="opacity-30">•</span>
									{/* timezoneHint is derived from the visitor's own
									browser timezone offset (now.getTimezoneOffset()),
									which is always the prerender build server's
									timezone (CI, effectively UTC) at snapshot time —
									guaranteed to differ from a real visitor's for
									anyone not in UTC. */}
									<LanguageReveal
										className="text-muted-foreground"
										inline
										suppressHydrationWarning
									>
										{timezoneHint}
									</LanguageReveal>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</SectionReveal>
	);
}
