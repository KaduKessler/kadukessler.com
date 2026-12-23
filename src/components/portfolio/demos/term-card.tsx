import { useState } from "react";
import { useCopy } from "../copy";

/** Real presets from the project: background, text, dim, accent, palette. */
const themes = [
	[
		"GitHub Dark",
		"#151b23",
		"#f0f6fc",
		"#6e7681",
		"#4493f8",
		"#ff7b72 #3fb950 #d29922 #58a6ff #be8fff #39c5cf",
	],
	[
		"Dracula",
		"#282a36",
		"#f8f8f2",
		"#6272a4",
		"#bd93f9",
		"#ff5555 #50fa7b #f1fa8c #bd93f9 #ff79c6 #8be9fd",
	],
	[
		"Tokyo Night",
		"#1a1b26",
		"#c0caf5",
		"#565f89",
		"#7aa2f7",
		"#f7768e #9ece6a #e0af68 #7aa2f7 #bb9af7 #7dcfff",
	],
	[
		"Nord",
		"#2e3440",
		"#d8dee9",
		"#4c566a",
		"#88c0d0",
		"#bf616a #a3be8c #ebcb8b #81a1c1 #b48ead #88c0d0",
	],
	[
		"GitHub Light",
		"#ffffff",
		"#1f2328",
		"#8c959f",
		"#0550ae",
		"#cf222e #116329 #4d2d00 #0969da #8250df #1b7c83",
	],
];
/** The example art that ships with the project. */
const art = `   (    (    (
    )  )  )  )
   (    (    (
################
################ ######
##            ## ##  ##
##            ## ##  ##
##            ## ######
 ##          ##
  ############
##################`;

export function TermCard() {
	const l = useCopy();
	const [theme, setTheme] = useState(0);
	const [name, setName] = useState("dev");
	const [, bg, fg, dim, accent, palette] = themes[theme];
	const fields = [
		[l("Função", "Role"), l("Desenvolvimento", "Software")],
		["Stack", "TypeScript, Go"],
		["Editor", "Neovim"],
	];

	return (
		<div className="sim term">
			<div
				className="term-card"
				style={{ background: bg, color: fg, borderColor: `${dim}55` }}
			>
				<p>
					<b style={{ color: accent }}>[{name || "dev"}@github ~]$</b> whoami
				</p>
				<div>
					<pre aria-hidden="true" style={{ color: accent }}>
						{art}
					</pre>
					<div>
						<dl>
							{fields.map(([label, value]) => (
								<div key={label}>
									<dt style={{ color: accent }}>{label}</dt>
									<dd>{value}</dd>
								</div>
							))}
						</dl>
						<div aria-hidden="true" className="term-palette">
							{palette.split(" ").map((color) => (
								<span key={color} style={{ background: color }} />
							))}
						</div>
					</div>
				</div>
			</div>
			<div className="term-body">
				<label>
					{l("Seu usuário", "Your username")}
					<input
						value={name}
						maxLength={12}
						spellCheck={false}
						autoCapitalize="off"
						autoComplete="off"
						onFocus={(e) => e.target.select()}
						onChange={(e) => setName(e.target.value.replace(/\s/g, ""))}
					/>
				</label>
				<div className="term-themes">
					{themes.map(([label, bg, , , accent], i) => (
						<button
							key={label}
							type="button"
							className="sim-choice"
							aria-pressed={i === theme}
							onClick={() => setTheme(i)}
						>
							<i style={{ background: bg, borderColor: accent }} />
							{label}
						</button>
					))}
				</div>
			</div>
		</div>
	);
}
