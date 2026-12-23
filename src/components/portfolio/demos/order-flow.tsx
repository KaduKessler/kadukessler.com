import { Minus, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { useCopy } from "../copy";

const PRICE = 100;
const LIMIT = 75;

/** One reservation, from the player's click to the delivery in the game. */
export function OrderFlow() {
	const l = useCopy();
	const [amount, setAmount] = useState(1);
	// 0: not sent yet; then pending, reserved and done, as on the site.
	const [step, setStep] = useState(0);
	const main = useRef<HTMLButtonElement>(null);
	const steps = [
		l("Pendente", "Pending"),
		l("Reservado", "Reserved"),
		l("Concluído", "Done"),
	];
	const say = [
		l(
			"Você é o jogador: escolha a quantidade e reserve.",
			"You are the player: pick a quantity and reserve.",
		),
		l(
			"Agora você é a administração, avisada no Discord. O jogador ainda pode cancelar.",
			"Now you are the admin, notified on Discord. The player can still cancel.",
		),
		l(
			"Item separado. Falta combinar a entrega dentro do jogo.",
			"Item set aside. Next, arrange the delivery in the game.",
		),
		l(
			`Entregue no jogo: ${amount} × caixa de pregos.`,
			`Delivered in the game: ${amount} × box of nails.`,
		),
	];
	const next = [
		l("Reservar", "Reserve"),
		l("Aprovar", "Approve"),
		l("Marcar como entregue", "Mark as delivered"),
		l("Pedido concluído", "Order done"),
	];
	const change = (by: number) =>
		step === 0 && setAmount(Math.min(LIMIT, Math.max(1, amount + by)));

	return (
		<div className="sim order">
			<div className="sim-head">
				<strong>
					{step
						? l("Pedido do jogador", "Player’s order")
						: l("Disponível (75)", "Available (75)")}
				</strong>
				<span>
					{step === 1 || step === 2
						? l("Visão da administração", "Admin view")
						: l("Visão do jogador", "Player view")}
				</span>
			</div>
			<div className="order-item">
				<span>
					{l("Caixa de pregos", "Box of nails")}
					<small>
						R$ {PRICE * amount}k, {l("dinheiro do jogo", "in-game money")}
					</small>
				</span>
				<button
					type="button"
					aria-label={l("Diminuir a quantidade", "Decrease quantity")}
					aria-disabled={step > 0 || amount === 1}
					onClick={() => change(-1)}
				>
					<Minus size={16} />
				</button>
				<b aria-live="polite">{amount}</b>
				<button
					type="button"
					aria-label={l("Aumentar a quantidade", "Increase quantity")}
					aria-disabled={step > 0 || amount === LIMIT}
					onClick={() => change(1)}
				>
					<Plus size={16} />
				</button>
			</div>
			<ol className="order-steps">
				{steps.map((name, i) => (
					<li
						key={name}
						data-on={step > i}
						aria-current={step === i + 1 ? "step" : undefined}
					>
						{name}
					</li>
				))}
			</ol>
			<p className="order-say" aria-live="polite">
				{say[step]}
			</p>
			<div className="order-actions">
				<button
					ref={main}
					type="button"
					className="sim-action"
					aria-disabled={step === 3}
					onClick={() => setStep(Math.min(3, step + 1))}
				>
					{next[step]}
				</button>
				{step === 1 && (
					<button
						type="button"
						className="sim-choice"
						onClick={() => {
							setStep(0);
							// This button goes away; the keyboard stays in place.
							main.current?.focus();
						}}
					>
						{l("Cancelar", "Cancel")}
					</button>
				)}
			</div>
		</div>
	);
}
