import { Check, Copy, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
	applyTheme,
	getThemeFx,
	runThemeTransition,
	setThemeFx,
	THEME_FX,
	type ThemeFx,
} from "@/lib/theme-transition";

/** Dev-only playground at /lab for trying motion ideas side by side. */

function Section({
	title,
	hint,
	children,
}: {
	title: string;
	hint: string;
	children: React.ReactNode;
}) {
	return (
		<section className="flex flex-col gap-4 border-t border-border pt-8">
			<div>
				<h2 className="text-lg font-semibold tracking-tight">{title}</h2>
				<p className="text-sm text-muted-foreground">{hint}</p>
			</div>
			{children}
		</section>
	);
}

function Pill({
	active,
	onClick,
	children,
}: {
	active: boolean;
	onClick: () => void;
	children: React.ReactNode;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-pressed={active}
			className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
				active
					? "border-foreground/30 bg-muted text-foreground"
					: "border-border text-muted-foreground hover:text-foreground"
			}`}
		>
			{children}
		</button>
	);
}

function ThemeLab() {
	const [fx, setFx] = useState<ThemeFx>(getThemeFx);

	const choose = (next: ThemeFx) => {
		setThemeFx(next);
		setFx(next);
	};

	const flip = (event: React.MouseEvent<HTMLButtonElement>) => {
		const rect = event.currentTarget.getBoundingClientRect();
		const next = document.documentElement.classList.contains("dark")
			? "light"
			: "dark";
		runThemeTransition(
			() => applyTheme(next),
			{ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
			fx,
		);
	};

	return (
		<Section
			title="Theme switch"
			hint="Pick a style, then flip the theme. The nav toggle on the real pages uses the same choice while you are in dev."
		>
			<div className="flex flex-wrap gap-2">
				{THEME_FX.map((option) => (
					<Pill
						key={option.id}
						active={fx === option.id}
						onClick={() => choose(option.id)}
					>
						{option.label}
					</Pill>
				))}
			</div>
			<button
				type="button"
				onClick={flip}
				className="flex size-14 items-center justify-center self-start rounded-full border border-border bg-card text-foreground transition-[scale] hover:bg-muted active:scale-95"
				aria-label="Flip theme"
			>
				<Sun className="hidden size-5 dark:block" />
				<Moon className="size-5 dark:hidden" />
			</button>
			<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
				{["Projects", "About", "Experience", "Stack"].map((name) => (
					<div
						key={name}
						className="rounded-xl border border-border bg-card p-4 text-sm"
					>
						<div className="font-medium text-foreground">{name}</div>
						<div className="mt-1 text-xs text-muted-foreground">
							Sample card
						</div>
					</div>
				))}
			</div>
		</Section>
	);
}

function CopyLab() {
	const [copied, setCopied] = useState(false);

	const click = () => {
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1500);
	};

	const base =
		"flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm";

	return (
		<Section
			title="Copy feedback"
			hint="Same click, two ways to show it worked."
		>
			<div className="flex flex-wrap gap-6">
				<div className="flex flex-col gap-2">
					<span className="font-mono text-[11px] text-muted-foreground">
						Current: instant swap
					</span>
					<button type="button" onClick={click} className={base}>
						{copied ? (
							<Check className="size-4" />
						) : (
							<Copy className="size-4" />
						)}
						Copy email
					</button>
				</div>
				<div className="flex flex-col gap-2">
					<span className="font-mono text-[11px] text-muted-foreground">
						Proposed: crossfade + small scale
					</span>
					<button type="button" onClick={click} className={base}>
						<span className="relative size-4">
							<Copy
								className="absolute inset-0 size-4 [transition:opacity_0.15s_ease-out,transform_0.15s_ease-out]"
								style={{
									opacity: copied ? 0 : 1,
									transform: copied ? "scale(0.6)" : "scale(1)",
								}}
							/>
							<Check
								className="absolute inset-0 size-4 text-emerald-500 [transition:opacity_0.15s_ease-out,transform_0.15s_ease-out]"
								style={{
									opacity: copied ? 1 : 0,
									transform: copied ? "scale(1)" : "scale(0.6)",
								}}
							/>
						</span>
						Copy email
					</button>
				</div>
			</div>
		</Section>
	);
}

const TYPES = ["All", "Product", "Client", "Personal", "Open source"];
const ITEMS = [
	["Alpha", "Product"],
	["Bravo", "Client"],
	["Charlie", "Personal"],
	["Delta", "Product"],
	["Echo", "Open source"],
	["Foxtrot", "Client"],
	["Golf", "Personal"],
	["Hotel", "Product"],
];

function FilterLab() {
	const [type, setType] = useState("All");
	const [round, setRound] = useState(0);
	const shown = ITEMS.filter(([, t]) => type === "All" || t === type);

	const pick = (next: string) => {
		setType(next);
		setRound((r) => r + 1);
	};

	return (
		<Section
			title="Filtering a list"
			hint="Change the filter. Left re-runs the full cascade each time; right is a single short fade."
		>
			<div className="flex flex-wrap gap-2">
				{TYPES.map((name) => (
					<Pill key={name} active={type === name} onClick={() => pick(name)}>
						{name}
					</Pill>
				))}
			</div>
			<style>{`
				@keyframes lab-in { from { opacity: 0; transform: scale(0.99); } }
				@keyframes lab-fade { from { opacity: 0; } }
			`}</style>
			<div className="grid grid-cols-2 gap-6">
				<div className="flex flex-col gap-2">
					<span className="font-mono text-[11px] text-muted-foreground">
						Current: cascade on every change
					</span>
					<div key={`a-${round}`} className="grid grid-cols-2 gap-2">
						{shown.map(([name, t], i) => (
							<div
								key={name}
								className="rounded-lg border border-border bg-card p-3 text-sm"
								style={{
									animation: `lab-in 0.4s ease-out ${i * 0.04}s both`,
								}}
							>
								{name}
								<div className="text-xs text-muted-foreground">{t}</div>
							</div>
						))}
					</div>
				</div>
				<div className="flex flex-col gap-2">
					<span className="font-mono text-[11px] text-muted-foreground">
						Proposed: one short fade
					</span>
					<div
						key={`b-${round}`}
						className="grid grid-cols-2 gap-2"
						style={{ animation: "lab-fade 0.15s ease-out both" }}
					>
						{shown.map(([name, t]) => (
							<div
								key={name}
								className="rounded-lg border border-border bg-card p-3 text-sm"
							>
								{name}
								<div className="text-xs text-muted-foreground">{t}</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</Section>
	);
}

export function Lab() {
	return (
		<main className="mx-auto flex max-w-2xl flex-col gap-10 px-4 py-16 sm:px-6">
			<header className="flex items-baseline justify-between">
				<h1 className="text-2xl font-semibold tracking-tight">Motion lab</h1>
				<Link to="/" className="text-xs text-muted-foreground hover:underline">
					Back to the site
				</Link>
			</header>
			<ThemeLab />
			<CopyLab />
			<FilterLab />
		</main>
	);
}
