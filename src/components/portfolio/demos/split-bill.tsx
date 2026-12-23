import { useState } from "react";
import { useCopy } from "../copy";

/** Prices that divide evenly by one, two or three people. */
const prices = [72, 36, 18];

export function SplitBill() {
	const l = useCopy();
	const people = ["Bia", "Rafa", l("Eu", "Me")];
	const items = [
		l("Pizza grande", "Large pizza"),
		l("Limonada", "Lemonade"),
		l("Sobremesa", "Dessert"),
	];
	const [shares, setShares] = useState([[0, 1, 2], [0, 1], [2]]);
	const money = (n: number) => `R$ ${n}${l(",00", ".00")}`;
	const owed = people.map((_, person) =>
		shares.reduce(
			(sum, who, item) =>
				who.includes(person) ? sum + prices[item] / who.length : sum,
			0,
		),
	);
	const loose = items.filter((_, item) => !shares[item].length);
	const debts = people.slice(0, 2).filter((_, person) => owed[person] > 0);

	function toggle(item: number, person: number) {
		setShares(
			shares.map((who, i) => {
				if (i !== item) return who;
				return who.includes(person)
					? who.filter((p) => p !== person)
					: [...who, person];
			}),
		);
	}

	return (
		<div className="sim">
			<div className="sim-head">
				<strong>{l("Pizza de domingo", "Sunday pizza")}</strong>
				<span>{money(126)}</span>
			</div>
			<ul className="split-items">
				{items.map((name, item) => (
					<li key={prices[item]}>
						<p>
							<span>{name}</span>
							<span>{money(prices[item])}</span>
						</p>
						<div>
							{people.map((person, i) => (
								<button
									key={person}
									type="button"
									className="sim-choice"
									aria-pressed={shares[item].includes(i)}
									aria-label={`${person}: ${name}`}
									onClick={() => toggle(item, i)}
								>
									{person}
								</button>
							))}
						</div>
					</li>
				))}
			</ul>
			<dl className="split-totals">
				{people.map((person, i) => (
					<div key={person}>
						<dt>{person}</dt>
						<dd>{money(owed[i])}</dd>
					</div>
				))}
			</dl>
			<p className="split-note" role="status">
				{loose.length
					? `${l("Sem dono", "Unclaimed")}: ${loose.join(", ")}`
					: debts.length
						? `${l("Pix a cobrar", "Pix to request")}: ${debts.join(l(" e ", " and "))}`
						: l("Ninguém deve nada a você", "Nobody owes you anything")}
			</p>
		</div>
	);
}
