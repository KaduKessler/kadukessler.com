import { Check, Download } from "lucide-react";
import { useState } from "react";
import { useCopy } from "../copy";

/** Twelve months on the portal; the folder may be missing some. */
export function FolderCheck() {
	const l = useCopy();
	const [portal, setPortal] = useState(0);
	const [missing, setMissing] = useState([
		[2, 7],
		[4, 5, 10],
	]);
	const months = l(
		"Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez",
		"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec",
	).split(" ");
	const gone = missing[portal];
	const save = (list: number[]) =>
		setMissing(missing.map((m, i) => (i === portal ? list : m)));

	return (
		<div className="sim folder">
			<div className="sim-head">
				<strong>Maria</strong>
				<span>{l("pessoa fictícia, 2025", "fictional person, 2025")}</span>
			</div>
			<div className="folder-body">
				<div className="folder-portals">
					{["Portal A", "Portal B"].map((name, i) => (
						<button
							key={name}
							type="button"
							className="sim-choice"
							aria-pressed={i === portal}
							onClick={() => setPortal(i)}
						>
							{name}
						</button>
					))}
				</div>
				<div className="folder-months">
					{months.map((month, i) => {
						const lost = gone.includes(i);
						return (
							<button
								key={month}
								type="button"
								aria-pressed={!lost}
								onClick={() =>
									save(lost ? gone.filter((m) => m !== i) : [...gone, i])
								}
							>
								{month}
								{lost ? (
									<span>{l("falta", "missing")}</span>
								) : (
									<Check size={15} aria-hidden />
								)}
							</button>
						);
					})}
				</div>
				<button
					type="button"
					className="sim-action"
					aria-disabled={!gone.length}
					onClick={() => save([])}
				>
					{gone.length > 0 && <Download size={17} aria-hidden />}
					{gone.length
						? gone.length === 1
							? l("Baixar o que falta", "Download the missing one")
							: l(
									`Baixar os ${gone.length} que faltam`,
									`Download the ${gone.length} missing`,
								)
						: l("Pasta igual ao portal", "Folder matches the portal")}
				</button>
			</div>
		</div>
	);
}
