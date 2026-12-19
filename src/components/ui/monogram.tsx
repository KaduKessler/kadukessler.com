import type { Ref } from "react";
export function Monogram({ svgRef }: { svgRef?: Ref<SVGSVGElement> }) {
	return (
		<svg
			ref={svgRef}
			viewBox="0 0 256 190"
			fill="currentColor"
			aria-hidden="true"
		>
			<path d="M29 0H68.5L57.5 75 121.5 0H166L93 85.5 156 190H109L54 99 40 190H.5Z" />
			<path d="M209.5 0H255.5L180 85.5 244 190H197L134 85.5Z" />
		</svg>
	);
}
