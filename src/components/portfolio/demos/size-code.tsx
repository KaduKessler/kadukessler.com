import { Check, Shirt } from "lucide-react";
import { useState } from "react";
import { useCopy } from "../copy";

const CODE = "MED-7K2QX";
/** Chest limits the partner-store example uses. */
const sizes = [
	[["P", "S"], 86],
	[["M", "M"], 94],
	[["G", "L"], 102],
	[["GG", "XL"], Number.POSITIVE_INFINITY],
] as const;

/** The customer measures, the store only ever sees the code and a size. */
export function SizeCode() {
	const l = useCopy();
	const [chest, setChest] = useState(92);
	const [used, setUsed] = useState(false);
	const best = sizes.findIndex(([, max]) => chest <= max);
	const size = l(sizes[best][0][0], sizes[best][0][1]);

	return (
		<div className="sim size">
			<div className="size-mine">
				<small>{l("Cliente", "Customer")}</small>
				<p>
					<strong>{CODE}</strong>
				</p>
				<label className="sim-range">
					<span>
						{l("Tórax", "Chest")} {chest} cm
					</span>
					<input
						type="range"
						min={78}
						max={112}
						value={chest}
						onChange={(e) => setChest(Number(e.target.value))}
						aria-valuetext={`${chest} cm`}
					/>
				</label>
			</div>
			<div className="size-store">
				<small>{l("Loja parceira", "Partner store")}</small>
				<div className="size-product">
					<span className="size-shirt" aria-hidden="true">
						<Shirt
							size={64}
							strokeWidth={1.3}
							style={{ scale: used ? 0.76 + best * 0.12 : 0.88 }}
						/>
					</span>
					<div>
						<b>{l("Camiseta", "T-shirt")}</b>
						<ol>
							{sizes.map(([name], i) => (
								<li key={name[0]} data-on={used && i === best}>
									{l(name[0], name[1])}
								</li>
							))}
						</ol>
					</div>
				</div>
				<output aria-live="polite">
					{used
						? l(
								`Tamanho ${size} recomendado pelas medidas.`,
								`Size ${size} recommended from the measurements.`,
							)
						: l("Nenhum tamanho sugerido ainda.", "No size suggested yet.")}
				</output>
				<button
					type="button"
					className="sim-action"
					aria-pressed={used}
					onClick={() => setUsed(!used)}
				>
					{used && <Check size={17} aria-hidden />}
					{used
						? l(`Código ${CODE} em uso`, `Code ${CODE} in use`)
						: l("Informar o código à loja", "Give the store the code")}
				</button>
			</div>
		</div>
	);
}
