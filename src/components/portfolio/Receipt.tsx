import { Ban, LoaderCircle, ReceiptText, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { useCopy } from "./copy";

const SIZE = 21;
/** Decorative squares that look like a QR code; they carry no data. */
const squares = Array.from({ length: SIZE * SIZE }, (_, i) => {
	const x = i % SIZE;
	const y = Math.floor(i / SIZE);
	for (const [cx, cy] of [
		[3, 3],
		[SIZE - 4, 3],
		[3, SIZE - 4],
	]) {
		const ring = Math.max(Math.abs(x - cx), Math.abs(y - cy));
		if (ring <= 4) return ring !== 2 && ring !== 4;
	}
	return (x * 7 + y * 13 + x * y * 5) % 11 < 5;
})
	.map((on, i) => (on ? `M${i % SIZE} ${Math.floor(i / SIZE)}h1v1h-1z` : ""))
	.join("");

type Step = "ready" | "sending" | "issued" | "cancelled";

/** Issue and cancel a tax receipt, with nothing sent anywhere. */
export function Receipt() {
	const l = useCopy();
	const [step, setStep] = useState<Step>("ready");
	useEffect(() => {
		if (step !== "sending") return;
		const timer = setTimeout(() => setStep("issued"), 900);
		return () => clearTimeout(timer);
	}, [step]);
	const views = {
		ready: [
			l("Pago com Pix", "Paid with Pix"),
			l("Emitir nota", "Issue receipt"),
		],
		sending: [
			l("Enviando à SEFAZ", "Sending to the tax office"),
			l("Autorizando", "Authorizing"),
		],
		issued: [
			l("NFC-e autorizada", "NFC-e authorized"),
			l("Cancelar nota", "Cancel receipt"),
		],
		cancelled: [
			l("Nota cancelada", "Receipt cancelled"),
			l("Emitir outra", "Issue another"),
		],
	};
	const next: Record<Step, Step> = {
		ready: "sending",
		sending: "sending",
		issued: "cancelled",
		cancelled: "ready",
	};
	const icons = {
		ready: ReceiptText,
		sending: LoaderCircle,
		issued: Ban,
		cancelled: RotateCcw,
	};
	const Icon = icons[step];
	const items = [
		[l("1 × X-salada", "1 × Cheeseburger"), l("26,00", "26.00")],
		[l("1 × Suco natural", "1 × Fresh juice"), l("12,00", "12.00")],
	];
	return (
		<div className="nota" data-step={step}>
			<div className="nota-paper">
				<header>
					<strong>{l("Mesa 4", "Table 4")}</strong>
					<span>
						{l("Simulação, sem valor fiscal", "Demo, not a tax document")}
					</span>
				</header>
				<dl>
					{items.map(([name, price]) => (
						<div key={name}>
							<dt>{name}</dt>
							<dd>R$ {price}</dd>
						</div>
					))}
					<div className="nota-total">
						<dt>Total</dt>
						<dd>R$ {l("38,00", "38.00")}</dd>
					</div>
				</dl>
				<div className="nota-code">
					<svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
						<path d={squares} />
					</svg>
					<p aria-live="polite">{views[step][0]}</p>
				</div>
			</div>
			<button
				type="button"
				aria-disabled={step === "sending"}
				onClick={() => setStep(next[step])}
			>
				<Icon size={17} aria-hidden />
				{views[step][1]}
			</button>
		</div>
	);
}
