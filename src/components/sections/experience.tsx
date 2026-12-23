import { ChevronDown, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { useCopy } from "@/components/portfolio/copy";
import { LanguageReveal } from "@/components/ui/language-reveal";
import {
	SectionReveal,
	Stagger,
	StaggerItem,
} from "@/components/ui/section-reveal";

type Role = {
	title: string;
	period: string;
	description: string;
	current?: boolean;
};

type ExperienceItemTranslation = {
	company: string;
	roles: Role[];
};

// Map original companies to their data (urls, techs, etc.)
const staticExperienceData: Record<
	string,
	{ url: string; techs: string[]; typeKey: string }
> = {
	"2M/MPE": {
		url: "https://mpe.com.br/quem-somos/",
		typeKey: "experience.types.clt",
		techs: [".NET", "React", "TypeScript", "IoT", "PostgreSQL", "Docker"],
	},
	"Self-employed": {
		url: "https://kadukessler.com",
		typeKey: "experience.types.freelance",
		techs: ["Vue", "Supabase", "NFC-e", "Astro", "WordPress"],
	},
	"Eloo Perícias": {
		url: "https://eloopericias.com.br",
		typeKey: "experience.types.freelance",
		techs: ["Python", "Django", "Rust", "VBA", "Automation"],
	},
	Autônomo: {
		url: "https://kadukessler.com",
		typeKey: "experience.types.freelance",
		techs: ["Vue", "Supabase", "NFC-e", "Astro", "WordPress"],
	},
};

function TechPill({ name }: { name: string }) {
	const l = useCopy();
	return (
		<span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs font-medium text-foreground/70 transition-colors duration-150 hover:border-muted-foreground/40 hover:text-foreground">
			{name === "Automation" ? l("Automação", name) : name}
		</span>
	);
}

type YearMonth = { y: number; m: number };

/** "05.2022 — Present" or "12.2025 — 04.2026" → start and end (null = ongoing). */
function parsePeriod(period: string) {
	const match = /^(\d{2})\.(\d{4})\s*—\s*(?:(\d{2})\.(\d{4}))?/.exec(period);
	if (!match) return null;
	return {
		start: { y: Number(match[2]), m: Number(match[1]) } as YearMonth,
		end: match[3]
			? ({ y: Number(match[4]), m: Number(match[3]) } as YearMonth)
			: null,
	};
}

const monthIndex = ({ y, m }: YearMonth) => y * 12 + m;

/**
 * Months covered by the roles of a company, counting both ends (like a CV).
 * An ongoing role needs "today", which would differ between the prerender
 * build and a visitor's clock, so it is only known after mount.
 */
function spanMonths(roles: Role[], nowIndex: number | null) {
	const periods = roles
		.map((role) => parsePeriod(role.period))
		.filter((p): p is NonNullable<typeof p> => p !== null);
	if (periods.length === 0) return null;
	const start = Math.min(...periods.map((p) => monthIndex(p.start)));
	const ongoing = periods.some((p) => p.end === null);
	if (ongoing && nowIndex === null) return null;
	const end = ongoing
		? (nowIndex as number)
		: Math.max(...periods.map((p) => monthIndex(p.end as YearMonth)));
	return Math.max(1, end - start + 1);
}

function useNowIndex() {
	const [nowIndex, setNowIndex] = useState<number | null>(null);
	useEffect(() => {
		const now = new Date();
		setNowIndex(now.getFullYear() * 12 + now.getMonth() + 1);
	}, []);
	return nowIndex;
}

function formatDuration(
	months: number,
	t: (key: string, options: { count: number }) => string,
) {
	const years = Math.floor(months / 12);
	const rest = months % 12;
	const parts: string[] = [];
	if (years > 0) parts.push(t("experience.years", { count: years }));
	if (rest > 0) parts.push(t("experience.months", { count: rest }));
	return parts.join(" ");
}

type ExperienceEntry = {
	item: ExperienceItemTranslation;
	itemIdx: number;
	staticData: { url: string; techs: string[]; typeKey: string };
	isCurrent: boolean;
	months: number | null;
};

function useExperienceEntries(): ExperienceEntry[] {
	const { t } = useTranslation();
	const nowIndex = useNowIndex();
	const items = t("experience.items", {
		returnObjects: true,
	}) as ExperienceItemTranslation[];

	return items.map((item, itemIdx) => ({
		item,
		itemIdx,
		staticData: staticExperienceData[
			item.company as keyof typeof staticExperienceData
		] || { url: "#", techs: [], typeKey: "experience.types.clt" },
		isCurrent: item.roles.some((role) => role.current),
		months: spanMonths(item.roles, nowIndex),
	}));
}

function CompanyLink({ entry }: { entry: ExperienceEntry }) {
	return (
		<a
			href={entry.staticData.url}
			target="_blank"
			rel="noopener noreferrer"
			className="group inline-flex items-center gap-1 text-base font-semibold leading-6 text-foreground transition-colors hover:text-foreground/80"
		>
			{entry.item.company}
			<ExternalLink className="size-3 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
		</a>
	);
}

function TypePill({ entry }: { entry: ExperienceEntry }) {
	const { t } = useTranslation();
	return (
		<span className="rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
			<LanguageReveal inline>{t(entry.staticData.typeKey)}</LanguageReveal>
		</span>
	);
}

function Duration({ entry }: { entry: ExperienceEntry }) {
	const { t } = useTranslation();
	if (entry.months === null) return null;
	return (
		<span
			data-client-only
			className="font-mono text-[11px] text-muted-foreground sm:text-xs"
		>
			{formatDuration(entry.months, t)}
		</span>
	);
}

function Techs({ entry }: { entry: ExperienceEntry }) {
	return (
		<Stagger className="flex flex-wrap gap-1.5" delay={0.05}>
			{entry.staticData.techs.map((tech) => (
				<StaggerItem key={tech}>
					<TechPill name={tech} />
				</StaggerItem>
			))}
		</Stagger>
	);
}

/** A role that folds. The ongoing one starts open, older ones start closed. */
function FoldRole({
	role,
	i18nPath,
	foldable,
}: {
	role: Role;
	i18nPath: string;
	foldable: boolean;
}) {
	const { t } = useTranslation();
	const [open, setOpen] = useState(!foldable || Boolean(role.current));
	// Data-derived id: useId() differs between the prerender and hydration passes.
	const panelId = `panel-${i18nPath}`;

	const header = (
		<>
			<span className="text-left text-sm font-semibold text-foreground">
				<LanguageReveal inline>{role.title}</LanguageReveal>
			</span>
			<span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground sm:ml-auto sm:text-xs">
				{role.current && (
					<>
						<span
							aria-hidden
							className="size-1.5 rounded-full bg-emerald-500"
						/>
						<span className="sr-only">{`${t("experience.current")}:`}</span>
					</>
				)}
				<LanguageReveal inline>{role.period}</LanguageReveal>
			</span>
		</>
	);

	return (
		<div className="flex flex-col">
			{foldable ? (
				<button
					type="button"
					onClick={() => setOpen((o) => !o)}
					aria-expanded={open}
					aria-controls={panelId}
					className="-mx-2 flex items-start gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<span className="flex flex-1 flex-wrap items-center gap-x-2.5 gap-y-1">
						{header}
					</span>
					<ChevronDown
						aria-hidden
						className={`mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
					/>
				</button>
			) : (
				<div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 py-1.5">
					{header}
				</div>
			)}
			<div
				id={panelId}
				inert={!open}
				className="grid transition-[grid-template-rows] duration-[280ms] ease-out"
				style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
			>
				<div className="overflow-hidden">
					<div
						style={{ opacity: open ? 1 : 0 }}
						className="pt-1 text-sm leading-relaxed text-foreground/80 transition-opacity duration-[280ms] ease-out"
					>
						<LanguageReveal>
							<Trans i18nKey={`${i18nPath}.description`}>
								{role.description}
							</Trans>
						</LanguageReveal>
					</div>
				</div>
			</div>
		</div>
	);
}

/** Vertical timeline: dot centered on the line, roles fold, no repeated "current" marker. */
function FoldingTimeline({ entries }: { entries: ExperienceEntry[] }) {
	return (
		<ol className="relative ml-1.5 flex flex-col gap-9 border-l border-border pl-6 sm:pl-8">
			{entries.map((entry) => (
				<li key={entry.item.company} className="relative">
					<span
						aria-hidden
						className={`absolute top-[7px] left-[-24.5px] size-2.5 -translate-x-1/2 rounded-full border-2 border-background sm:left-[-32.5px] ${entry.isCurrent ? "bg-emerald-500" : "bg-muted-foreground/50"}`}
					/>
					<div className="flex flex-col gap-3">
						<div className="flex flex-wrap items-center gap-x-3 gap-y-1">
							<CompanyLink entry={entry} />
							<TypePill entry={entry} />
							<span className="sm:ml-auto">
								<Duration entry={entry} />
							</span>
						</div>
						<div className="flex flex-col gap-1">
							{entry.item.roles.map((role, roleIdx) => (
								<FoldRole
									key={`${entry.item.company}-${role.title}-${role.period}`}
									role={role}
									foldable={entry.item.roles.length > 1}
									i18nPath={`experience.items.${entry.itemIdx}.roles.${roleIdx}`}
								/>
							))}
						</div>
						<Techs entry={entry} />
					</div>
				</li>
			))}
		</ol>
	);
}

export function Experience() {
	const { t } = useTranslation();
	const entries = useExperienceEntries();

	return (
		<SectionReveal delay={0.1}>
			<section className="flex flex-col gap-5">
				<h2 className="text-xl font-semibold tracking-tight">
					<LanguageReveal inline>{t("experience.title")}</LanguageReveal>
				</h2>
				<FoldingTimeline entries={entries} />
			</section>
		</SectionReveal>
	);
}
