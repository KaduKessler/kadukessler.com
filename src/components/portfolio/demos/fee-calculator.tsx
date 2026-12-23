import { useState } from "react";
import { useCopy } from "../copy";

/** Same rules as the app: 5% per complexity factor, 4% for one risk factor. */
const COMPLEXITY = 5;
const RISK = 4;

export function FeeCalculator() {
	const l = useCopy();
	const services = [
		{ name: l("Divórcio consensual", "Consensual divorce"), base: 11145 },
		{ name: l("Ação de alimentos", "Child support claim"), base: 6000 },
		{ name: l("Cobrança indevida", "Wrongful billing"), base: 5000 },
	];
	const factors = [
		l("Prazo apertado", "Tight deadline"),
		l("Muitos documentos", "Many documents"),
		l("Cliente novo", "New client"),
	];
	const [service, setService] = useState(0);
	const [on, setOn] = useState([true, false, false]);
	const [discount, setDiscount] = useState(0);
	const { base } = services[service];
	const complexity = on.slice(0, 2).filter(Boolean).length * COMPLEXITY;
	const risk = on[2] ? RISK : 0;
	const fee =
		base * (1 + complexity / 100) * (1 + risk / 100) * (1 - discount / 100);
	const low = fee < base - 0.005;
	const money = (n: number) =>
		`R$ ${n.toLocaleString(l("pt-BR", "en-US"), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

	return (
		<div className="sim fee">
			<div className="fee-services">
				{services.map(({ name, base }, i) => (
					<button
						key={name}
						type="button"
						aria-pressed={i === service}
						onClick={() => setService(i)}
					>
						{name}
						<span>{money(base)}</span>
					</button>
				))}
			</div>
			<div className="fee-body">
				<div className="fee-factors">
					{factors.map((name, i) => (
						<button
							key={name}
							type="button"
							className="sim-choice"
							aria-pressed={on[i]}
							onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}
						>
							{name} <small>+{i === 2 ? RISK : COMPLEXITY}%</small>
						</button>
					))}
				</div>
				<label className="sim-range">
					<span>
						{l("Desconto", "Discount")} {discount}%
					</span>
					<input
						type="range"
						min={0}
						max={30}
						value={discount}
						onChange={(e) => setDiscount(Number(e.target.value))}
						aria-valuetext={`${discount}%`}
					/>
				</label>
				<output aria-live="polite" data-low={low}>
					<strong>{money(fee)}</strong>
					{low
						? l(
								`Abaixo da tabela em ${money(base - fee)}: possível aviltamento, precisa de justificativa.`,
								`${money(base - fee)} below the table: possible undervaluation, needs a justification.`,
							)
						: l(
								"Dentro da tabela da OAB/RS 2026.",
								"Within the OAB/RS 2026 fee table.",
							)}
				</output>
			</div>
		</div>
	);
}
