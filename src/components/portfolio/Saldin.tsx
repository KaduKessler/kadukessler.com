import { CheckCheck, ReceiptText } from "lucide-react";
import { useState } from "react";
import { useCopy } from "./copy";

export function Saldin() {
	const l = useCopy();
	const items = [
		[l("Pizza grande", "Large pizza"), 72],
		[l("Limonada", "Lemonade"), 12],
		[l("Sobremesa", "Dessert"), 18],
	] as const;
	const names = [l("Eu", "Me"), "Bia", "Rafa"];
	const [owners, setOwners] = useState([0, 1, 2]);
	return (
		<div className="chatbox">
			<div className="bar">
				<img src="/images/projects/saldin-logo.webp" alt="" />{" "}
				<div>
					Saldin<small>{l("bot no Telegram", "Telegram bot")}</small>
				</div>
			</div>
			<div className="thread">
				<div className="out appear">
					<ReceiptText /> {l("Jantar", "Dinner")} · R$ 102,00 <CheckCheck />
				</div>
				<div className="bubble appear">
					<span className="split-instructions">
						{l(
							"Li 3 itens da nota. Toque no nome para trocar quem paga.",
							"I found 3 items. Tap a name to change who pays.",
						)}
					</span>
					{items.map(([item, price], i) => (
						<div key={item} className="split">
							{item} <span>R$ {price}</span>
							<button
								type="button"
								aria-label={`${item} ${l("pago por", "paid by")} ${names[owners[i]]}. ${l("Trocar pessoa", "Change person")}`}
								onClick={() =>
									setOwners(owners.map((v, j) => (i === j ? (v + 1) % 3 : v)))
								}
							>
								<span className="payer">{names[owners[i]]}</span> ↻
							</button>
						</div>
					))}
				</div>
				<div className="totals" aria-live="polite">
					{names.map((name, i) => {
						const amount = items.reduce(
							(sum, item, j) => (owners[j] === i ? sum + item[1] : sum),
							0,
						);
						return (
							<div key={name}>
								{name}
								<strong>R$ {amount}</strong>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
}
