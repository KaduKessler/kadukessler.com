import { BriefcaseBusiness, Github, Mail, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
	CopyEmailButton,
	CopyEmailStatus,
	useCopyEmail,
} from "@/components/ui/copy-email";
import { Monogram } from "@/components/ui/monogram";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import "./origin.css";

const email = "kadukessler@gmail.com";
const clock = new Intl.DateTimeFormat("pt-BR", {
	timeZone: "America/Sao_Paulo",
	hour: "2-digit",
	minute: "2-digit",
});
export function OriginHero({
	fluid = false,
	subtle,
}: {
	fluid?: boolean;
	subtle?: boolean;
}) {
	const { t, i18n } = useTranslation();
	const [visitor, setVisitor] = useState(false);
	const [over, hover] = useState(false);
	const local = subtle && (visitor || over);
	const [now, setNow] = useState(() => new Date());
	const reduced = usePrefersReducedMotion();
	const logo = useRef<SVGSVGElement>(null);
	const mail = useRef<HTMLAnchorElement>(null);
	const copyEmail = useCopyEmail(email, mail);
	useEffect(() => {
		const id = setInterval(() => setNow(new Date()), 15000);
		return () => clearInterval(id);
	}, []);
	return (
		<section className="origin">
			<div
				className={`flex items-center ${fluid ? "gap-4 sm:gap-7" : "gap-3 sm:gap-5"}`}
			>
				<button
					type="button"
					className="origin-logo"
					disabled={reduced}
					aria-label={t("hero.replay")}
					onClick={() => {
						const paths = logo.current?.querySelectorAll("path");
						if (!paths) return;
						paths.forEach((path, index) => {
							const position = getComputedStyle(path).translate;
							for (const animation of path.getAnimations()) {
								if (animation.id === "replay-logo") animation.cancel();
							}
							path.animate(
								[
									{
										translate: position === "none" ? "0px" : position,
										easing: "cubic-bezier(0.23,1,0.32,1)",
									},
									{
										translate: index ? "15px" : "-11px",
										offset: 0.36,
										easing: "cubic-bezier(.2,.76,.22,1)",
									},
									{ translate: "0px" },
								],
								{ id: "replay-logo", duration: 250 },
							);
						});
					}}
				>
					<Monogram svgRef={logo} />
				</button>
				<div>
					<h1>Kadu Kessler</h1>
					<p className="mt-2 font-mono text-[11px] text-muted-foreground sm:text-sm">
						{t("hero.role")}
					</p>
				</div>
			</div>
			<p className="origin-bio">
				{fluid ? (
					t("hero.introFluid")
				) : (
					<Trans
						i18nKey="hero.bio"
						components={{
							pos: <Link to="/projects/pdv-fiscal" />,
							office: <Link to="/#experience" />,
						}}
					/>
				)}
			</p>
			<div className="origin-panel">
				<div>
					<Github />
					<div>
						<small>GitHub</small>
						<a
							href="https://github.com/KaduKessler"
							target="_blank"
							rel="noreferrer"
						>
							KaduKessler
						</a>
					</div>
				</div>
				<div>
					<Mail />
					<div>
						<small>Email</small>
						<a ref={mail} href={`mailto:${email}`}>
							{email}
						</a>
					</div>
					<CopyEmailButton
						className="ml-auto"
						status={copyEmail.status}
						onCopy={copyEmail.copy}
					/>
					<CopyEmailStatus status={copyEmail.status} />
				</div>
				<div>
					<BriefcaseBusiness />
					<div>
						<small>{t("hero.currentRole")}</small>
						<Link to="/#experience">{t("hero.currentRoleWhere")}</Link>
					</div>
				</div>
				<div>
					<MapPin />
					<div>
						<small>
							{subtle ? (
								<button
									type="button"
									className="zone"
									aria-pressed={visitor}
									onMouseEnter={() => hover(true)}
									onMouseLeave={() => hover(false)}
									onClick={() => {
										hover(false);
										setVisitor(!visitor);
									}}
								>
									{/* One text node: the prerendered HTML merges adjacent
									    ones, which then fails hydration. */}
									{`${
										local
											? i18n.language.startsWith("pt")
												? "Seu horário"
												: "Your time"
											: t("hero.localTime")
									} `}
									<time suppressHydrationWarning>
										{local
											? now.toLocaleTimeString("pt-BR", {
													hour: "2-digit",
													minute: "2-digit",
												})
											: clock.format(now)}
									</time>
								</button>
							) : (
								<>
									{t("hero.localTime")}
									<time className="ml-1" suppressHydrationWarning>
										{clock.format(now)}
									</time>
								</>
							)}
						</small>
						<a
							href="https://maps.google.com/?q=Santa+Maria,+RS"
							target="_blank"
							rel="noreferrer"
						>
							Santa Maria, RS
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
