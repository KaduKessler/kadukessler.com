import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";
import { useCopy } from "./copy";
export function Adelaine() {
	const l = useCopy();
	const trigger = useRef<HTMLButtonElement>(null);
	const close = useRef<HTMLButtonElement>(null);
	function toggle(value: boolean) {
		setOpen(value);
		requestAnimationFrame(() =>
			(value ? close : trigger).current?.focus({ preventScroll: true }),
		);
	}
	function handleEscape(e: KeyboardEvent<HTMLButtonElement>) {
		if (e.key === "Escape") toggle(false);
	}
	const [open, setOpen] = useState(false);
	const [mode, setMode] = useState("online");
	return (
		<div className="nutrition">
			<div className="brand">
				Adelaine B. Kessler<small>{l("Nutricionista", "Nutritionist")}</small>
			</div>
			<div className="landing">
				<div className="photo" />
				<div className="intro appear" inert={open}>
					<small>{l("Presencial e online", "In person and online")}</small>
					<strong>
						{l(
							"Nutrição que cabe na sua vida.",
							"Nutrition that fits your life.",
						)}
					</strong>
					<button
						type="button"
						ref={trigger}
						aria-expanded={open}
						onClick={() => toggle(true)}
					>
						{l("Agendar consulta", "Book a visit")} <ArrowUpRight />
					</button>
				</div>
			</div>

			<div className="booking" inert={!open}>
				<div className="bar">
					<MessageCircle /> WhatsApp · {l("Prévia", "Preview")}
					<button
						type="button"
						aria-label={l("Fechar prévia", "Close preview")}
						ref={close}
						onKeyDown={handleEscape}
						onClick={() => toggle(false)}
					>
						<X />
					</button>
				</div>
				<div className="booking-body">
					<b>{l("Como prefere a consulta?", "How would you like to meet?")}</b>
					<div>
						{["online", "presencial"].map((m) => (
							<button
								key={m === "online" ? m : l("presencial", "in person")}
								onKeyDown={handleEscape}
								type="button"
								aria-pressed={mode === m}
								onClick={() => setMode(m)}
							>
								{m === "online" ? m : l("presencial", "in person")}
							</button>
						))}
					</div>
					<div className="message-stack" aria-live="polite">
						{["online", "presencial"].map((m) => (
							<p key={m} inert={mode !== m}>
								{l(
									`Olá, Adelaine! Quero agendar uma consulta ${m}. Quais horários estão disponíveis?`,
									`Hi Adelaine! I’d like to book an appointment ${m === "online" ? "online" : "in person"}. When are you available?`,
								)}
							</p>
						))}
					</div>
					<small>
						{l(
							"Mensagem de exemplo. Nada será enviado.",
							"Sample message. Nothing will be sent.",
						)}
					</small>
				</div>
			</div>
		</div>
	);
}
