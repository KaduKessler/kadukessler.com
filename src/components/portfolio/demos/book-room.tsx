import { Check, X } from "lucide-react";
import { useState } from "react";
import { useCopy } from "../copy";

const hours = [9, 14, 16];
/** Who already has the room, by week, day and hour. */
const taken: Record<string, string> = {
	"0-0-9": "João",
	"2-1-14": "Carolina",
	"1-2-9": "Paulo",
	"3-2-16": "Fernanda",
};

/** One date is free; the whole series may not be. */
export function BookRoom() {
	const l = useCopy();
	const [day, setDay] = useState(1);
	const [hour, setHour] = useState(14);
	const [weekly, setWeekly] = useState(false);
	const [booked, setBooked] = useState(false);
	const days = [l("Seg", "Mon"), l("Ter", "Tue"), l("Qua", "Wed")];
	const dates = [0, 1, 2, 3].map((week) => ({
		// January 4, 2027 is a Monday.
		name: `${days[day]}, ${l(`${4 + day + week * 7} jan`, `Jan ${4 + day + week * 7}`)}`,
		client: taken[`${week}-${day}-${hour}`],
	}));
	const wanted = weekly ? dates : dates.slice(0, 1);
	const clashes = wanted.filter(({ client }) => client).length;
	const free = wanted.length - clashes;
	const change = (apply: () => void) => {
		apply();
		setBooked(false);
	};

	return (
		<div className="sim room-sim">
			<div className="sim-head">
				<strong>{l("Salão de Reuniões", "Meeting room")}</strong>
				<span>{l("Janeiro de 2027", "January 2027")}</span>
			</div>
			<div className="room-choices">
				{days.map((name, i) => (
					<button
						key={name}
						type="button"
						className="sim-choice"
						aria-pressed={day === i}
						onClick={() => change(() => setDay(i))}
					>
						{name}
					</button>
				))}
				{hours.map((time) => (
					<button
						key={time}
						type="button"
						className="sim-choice"
						aria-pressed={hour === time}
						onClick={() => change(() => setHour(time))}
					>
						{`${time}:00`}
					</button>
				))}
				<button
					type="button"
					className="sim-choice room-weekly"
					aria-pressed={weekly}
					onClick={() => change(() => setWeekly(!weekly))}
				>
					{l("Repetir toda semana", "Repeat every week")}
				</button>
			</div>
			<ul className="room-dates">
				{dates.map(({ name, client }, i) => {
					const used = i < wanted.length;
					return (
						<li key={name} data-used={used} data-clash={used && !!client}>
							<span>{name}</span>
							{used && (
								<b>
									{client ? <X size={14} /> : <Check size={14} />}
									{client
										? `${l("Reservado para", "Taken by")} ${client}`
										: booked
											? l("Sua reserva", "Your booking")
											: l("Livre", "Free")}
								</b>
							)}
						</li>
					);
				})}
			</ul>
			<div className="room-foot">
				<output aria-live="polite">
					{booked
						? clashes
							? l(
									`${free} datas reservadas, 1 pulada.`,
									`${free} dates booked, 1 skipped.`,
								)
							: l("Tudo reservado, sem choque.", "All booked, no clashes.")
						: clashes
							? l("Uma data já tem dono.", "One date is taken.")
							: weekly
								? l("As 4 datas estão livres.", "All 4 dates are free.")
								: l("A data está livre.", "The date is free.")}
				</output>
				<button
					type="button"
					className="sim-action"
					aria-disabled={free === 0}
					onClick={() => free > 0 && setBooked(!booked)}
				>
					{booked
						? l("Cancelar", "Cancel")
						: clashes && free
							? l("Pular e reservar", "Skip and book")
							: l("Reservar", "Book")}
				</button>
			</div>
		</div>
	);
}
