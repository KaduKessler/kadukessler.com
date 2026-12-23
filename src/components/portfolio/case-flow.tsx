import { ArrowRight } from "lucide-react";
import { Fragment } from "react";

/** A small diagram for the technical details: named paths, each with its steps.
 * Side by side on a wide screen, one below the other on a phone. */
export function CaseFlow({
	paths,
	caption,
}: {
	paths: [name: string, ...steps: string[]][];
	caption: string;
}) {
	return (
		<figure className="case-flow not-prose">
			{paths.map(([name, ...steps]) => (
				<Fragment key={name}>
					<strong>{name}</strong>
					<ol>
						{steps.map((step, i) => (
							<li key={step}>
								{i > 0 && <ArrowRight size={16} aria-hidden />}
								<span>{step}</span>
							</li>
						))}
					</ol>
				</Fragment>
			))}
			<figcaption>{caption}</figcaption>
		</figure>
	);
}
