import {
	Beef,
	CheckCircle2,
	CupSoda,
	Minus,
	Plus,
	ReceiptText,
	RotateCcw,
	Sandwich,
} from "lucide-react";
import { useState } from "react";
import { useCopy } from "./copy";

export function Pario() {
	const l = useCopy();
	const menu = [
		[l("X-salada", "Cheeseburger"), 26, Sandwich],
		[l("Porção de carne", "Steak platter"), 38, Beef],
		[l("Suco natural", "Fresh juice"), 12, CupSoda],
	] as const;
	const [cart, setCart] = useState([1, 0, 1]);
	const [step, setStep] = useState(0);
	const total = cart.reduce((sum, n, i) => sum + n * menu[i][1], 0);
	function change(index: number, delta: number) {
		setCart(cart.map((n, i) => (i === index ? n + delta : n)));
	}
	return (
		<div className="pos">
			<div className="bar">
				<img src="/images/projects/pario-pdv-logo.webp" alt="Parió" />
				{l("Pedido rápido", "Quick order")}{" "}
				<small>{l("Balcão 986", "Counter 986")}</small>
			</div>
			{step === 0 ? (
				<div className="appear">
					{menu.map(([name, price, Icon], i) => (
						<div className="product" key={name}>
							<Icon />
							<div>
								{name}
								<small>R$ {price},00</small>
							</div>
							<button
								type="button"
								aria-label={`${l("Remover", "Remove")} ${name}`}
								disabled={!cart[i]}
								onClick={() => change(i, -1)}
							>
								<Minus />
							</button>
							<b>{cart[i]}</b>
							<button
								type="button"
								aria-label={`${l("Adicionar", "Add")} ${name}`}
								disabled={cart[i] >= 99}
								onClick={() => change(i, 1)}
							>
								<Plus />
							</button>
						</div>
					))}
					<button
						type="button"
						className="pay"
						disabled={!total}
						onClick={() => setStep(1)}
					>
						{l("Receber com Pix", "Pay with Pix")} <b>R$ {total},00</b>
					</button>
				</div>
			) : (
				<div key={step} className="receipt appear" aria-live="polite">
					{step === 1 ? <ReceiptText /> : <CheckCircle2 />}
					<strong>
						{step === 1
							? l("Pagamento confirmado", "Payment confirmed")
							: l("NFC-e autorizada", "Receipt issued")}
					</strong>
					<p>Pix · R$ {total},00</p>
					<small>
						{cart
							.flatMap((n, i) => (n ? [`${n} × ${menu[i][0]}`] : []))
							.join(" · ")}
					</small>
					<button
						type="button"
						className="pay"
						onClick={() => {
							if (step === 2) setCart([0, 0, 0]);
							setStep(step === 1 ? 2 : 0);
						}}
					>
						{step === 1 ? (
							<>
								<ReceiptText /> {l("Emitir NFC-e", "Issue receipt")}
							</>
						) : (
							<>
								<RotateCcw /> {l("Novo pedido", "New order")}
							</>
						)}
					</button>
				</div>
			)}
		</div>
	);
}
