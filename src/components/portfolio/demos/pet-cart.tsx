import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useCopy } from "../copy";

const DELIVERY = 15;

/** The site's cart, with its own products and prices. */
export function PetCart() {
	const l = useCopy();
	const products = [
		{
			name: l("Ração para cães", "Dog food"),
			note: l("2,7 kg", "2.7 kg"),
			price: 47,
		},
		{ name: l("Biscoitos para gatos", "Cat treats"), note: "500 g", price: 25 },
		{
			name: l("Mordedor", "Chew toy"),
			note: l("Médio", "Medium"),
			price: 30,
		},
	];
	const [amounts, setAmounts] = useState([1, 1, 0]);
	const goods = products.reduce((sum, p, i) => sum + p.price * amounts[i], 0);
	const total = goods ? goods + DELIVERY : 0;
	const money = (n: number) => `R$ ${n}${l(",00", ".00")}`;
	const change = (i: number, by: number) =>
		setAmounts(
			amounts.map((n, j) => (j === i ? Math.min(9, Math.max(0, n + by)) : n)),
		);

	return (
		<div className="sim cart">
			<div className="sim-head">
				<strong>{l("Carrinho", "Cart")}</strong>
				<span>{l("loja fictícia", "fictional store")}</span>
			</div>
			<ul>
				{products.map(({ name, note, price }, i) => (
					<li key={name} data-empty={!amounts[i]}>
						<span>
							{name}
							<small>
								{note} · {money(price)}
							</small>
						</span>
						<button
							type="button"
							aria-label={`${l("Tirar", "Remove")}: ${name}`}
							aria-disabled={!amounts[i]}
							onClick={() => change(i, -1)}
						>
							<Minus size={16} />
						</button>
						<b aria-live="polite">{amounts[i]}</b>
						<button
							type="button"
							aria-label={`${l("Adicionar", "Add")}: ${name}`}
							onClick={() => change(i, 1)}
						>
							<Plus size={16} />
						</button>
					</li>
				))}
			</ul>
			<output aria-live="polite">
				<span>
					{goods
						? l(
								`Total com entrega de ${money(DELIVERY)}`,
								`Total with ${money(DELIVERY)} delivery`,
							)
						: l("Carrinho vazio", "Empty cart")}
				</span>
				<strong>{money(total)}</strong>
			</output>
		</div>
	);
}
