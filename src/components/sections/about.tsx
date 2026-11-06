import { Trans, useTranslation } from "react-i18next";
import { LanguageReveal } from "@/components/ui/language-reveal";
import {
	SectionReveal,
	Stagger,
	StaggerItem,
} from "@/components/ui/section-reveal";

export function About() {
	const { t } = useTranslation();

	return (
		<SectionReveal delay={0.05} immediate>
			<section className="flex flex-col gap-5">
				<h2 className="text-xl font-semibold tracking-tight">
					<LanguageReveal inline>{t("about.title")}</LanguageReveal>
				</h2>

				<Stagger
					className="flex flex-col gap-4 text-sm leading-relaxed text-foreground/80 sm:text-[15px]"
					delay={0.08}
					immediate
				>
					<StaggerItem immediate>
						<LanguageReveal>
							<Trans
								i18nKey="about.p1"
								components={{
									dotnet: <span className="font-medium text-foreground" />,
									react: <span className="font-medium text-foreground" />,
									role: <span className="font-medium text-foreground" />,
									company: <span className="font-medium text-foreground" />,
								}}
							>
								I build complete systems: the code together with the deployment,
								infrastructure, and security around it, not just isolated
								features. Currently a <role>Full-Stack Developer</role> at{" "}
								<company>2M/MPE</company>, working with <dotnet>.NET</dotnet>{" "}
								and <react>React</react> to build production-ready systems,
								integrate IoT devices, and manage complex data flows. I also
								freelance for clients outside work hours, using tools like Vue,
								Astro, and Python.
							</Trans>
						</LanguageReveal>
					</StaggerItem>
					<StaggerItem immediate>
						<LanguageReveal>
							<Trans
								i18nKey="about.p2"
								components={{
									REDACTED: <span className="font-medium text-foreground" />,
									course: <span className="font-medium text-foreground" />,
									uni: <span className="font-medium text-foreground" />,
								}}
							>
								I'm a core contributor to <REDACTED>REDACTED</REDACTED>, a web
								platform for event management, security, and intelligent
								monitoring. Graduated in{" "}
								<course>Analysis and Systems Development</course> from{" "}
								<uni>PUCRS</uni>.
							</Trans>
						</LanguageReveal>
					</StaggerItem>
					<StaggerItem immediate>
						<LanguageReveal>
							<Trans
								i18nKey="about.p3"
								components={{
									proxmox: <span className="font-medium text-foreground" />,
									oci: <span className="font-medium text-foreground" />,
								}}
							>
								Beyond building software, I enjoy infrastructure and
								understanding how things work from end-to-end. I run a home
								setup with <proxmox>Proxmox</proxmox> and manage cloud instances
								on <oci>OCI (Oracle Linux)</oci> to host my own services and
								experiment with the DevOps mindset.
							</Trans>
						</LanguageReveal>
					</StaggerItem>
					<StaggerItem immediate>
						<LanguageReveal>{t("about.p4")}</LanguageReveal>
					</StaggerItem>
				</Stagger>
			</section>
		</SectionReveal>
	);
}
