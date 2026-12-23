import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import {
	SiDocker,
	SiFastapi,
	SiGit,
	SiLinux,
	SiNextdotjs,
	SiPostgresql,
	SiPython,
	SiReact,
	SiSqlite,
	SiTailwindcss,
	SiTypescript,
} from "react-icons/si";

import {
	CopyEmailButton,
	CopyEmailStatus,
	useCopyEmail,
} from "@/components/ui/copy-email";
import { Monogram } from "@/components/ui/monogram";
import { CSharpIcon, DotnetIcon } from "@/components/ui/tech-badges";

import { scrollBehavior } from "@/lib/scroll";
import "./editions.css";

function useCopy() {
	const { t, i18n } = useTranslation();

	const pt = i18n.language.startsWith("pt");

	return { t, pt, l: (br: string, en: string) => (pt ? br : en) };
}

type Props = { author: boolean };

const technologies = [
	["React", SiReact, "#42bfdf"],
	["Next.js", SiNextdotjs, "currentColor"],
	["TypeScript", SiTypescript, "#438de0"],
	["Tailwind CSS", SiTailwindcss, "#29b6c9"],
	["C#", CSharpIcon, "#ad76dc"],
	["ASP.NET Core", DotnetIcon, "#9262f4"],
	["Python", SiPython, "#548ecd"],
	["FastAPI", SiFastapi, "#19a999"],
	["PostgreSQL", SiPostgresql, "#538bbd"],
	["SQLite", SiSqlite, "#43a5cc"],
	["Docker", SiDocker, "#2496ed"],
	["Linux", SiLinux, "#e7ae39"],
	["Git", SiGit, "#ef6246"],
] as const;

export function Tools() {
	const { t } = useCopy();
	return (
		<section className="edition-block stack-index">
			<h2>{t("stack.title")}</h2>
			<ul className="stack-logos">
				{technologies.map(([name, Icon, tone]) => (
					<li key={name} style={{ "--tone": tone } as CSSProperties}>
						<Icon size={28} aria-hidden="true" />
						{name}
					</li>
				))}
			</ul>
		</section>
	);
}

const email = "kadukessler@gmail.com";

export function Closing({ author }: Props) {
	const { l, t } = useCopy();

	const address = useRef<HTMLAnchorElement>(null);
	const { status, copy } = useCopyEmail(email, address);

	return (
		<section className="edition-block closing">
			<h2>
				{author ? l("Vamos conversar?", "Let’s talk.") : t("contact.title")}
			</h2>
			{author && <p>{t("contact.description")}</p>}
			<div className="address">
				<a ref={address} href={`mailto:${email}`}>
					{email}
				</a>
				<CopyEmailButton status={status} onCopy={copy} />
				<CopyEmailStatus status={status} visible />
			</div>

			<div className="social">
				<a href="https://github.com/kadukessler">
					GitHub <ArrowUpRight size={15} />
				</a>
				<a href="https://linkedin.com/in/kadukessler">
					LinkedIn <ArrowUpRight size={15} />
				</a>
			</div>
		</section>
	);
}

export function Signature() {
	const { l } = useCopy();

	return (
		<footer className="signature" data-back-to-top>
			<button
				type="button"
				onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
			>
				<Monogram />
				{`Kadu Kessler © ${new Date().getFullYear()}`}
				<span>
					{`${l("Topo", "Top")} `}
					<ArrowUp size={15} />
				</span>
			</button>
		</footer>
	);
}
