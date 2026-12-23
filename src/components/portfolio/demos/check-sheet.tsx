import { Check, CircleAlert, FileCheck2 } from "lucide-react";
import { useState } from "react";
import { useCopy } from "../copy";

/** Limits of WHO Anthro 3.2.2 for weight and length. */
const limits = { weight: [0.9, 58], length: [38, 150] } as const;
type Field = keyof typeof limits;

/** Each problem shows up on its row, and the file waits until none is left. */
export function CheckSheet() {
	const l = useCopy();
	const local = (n: string) => l(n.replace(".", ","), n.replace(",", "."));
	const [sheet, setSheet] = useState([
		{ line: 2, id: "C001", weight: "8.1", length: "68.5" },
		{ line: 3, id: "C002", weight: "98", length: "77.2" },
		{ line: 4, id: "C003", weight: "11.6", length: "0.85" },
	]);
	const [exported, setExported] = useState(false);
	const names = {
		weight: l("Peso", "Weight"),
		length: l("Comprimento", "Length"),
	};
	const wrong = (field: Field, value: string) => {
		const number = Number(value.replace(",", "."));
		return (
			!value || !(number >= limits[field][0] && number <= limits[field][1])
		);
	};
	const errors = sheet.flatMap((row) =>
		(["weight", "length"] as const)
			.filter((field) => wrong(field, row[field]))
			.map((field) => ({ ...row, field })),
	);
	const [first] = errors;
	const write = (line: number, field: Field, value: string) => {
		setExported(false);
		setSheet(
			sheet.map((row) =>
				row.line === line ? { ...row, [field]: value } : row,
			),
		);
	};

	return (
		<div className="sim check">
			<div className="sim-head">
				<strong>{l("coleta.xlsx", "survey.xlsx")}</strong>
				<span>{l("3 crianças fictícias", "3 fictional children")}</span>
			</div>
			<table>
				<thead>
					<tr>
						<th>{l("Linha", "Row")}</th>
						<th>ID</th>
						<th>{l("Peso (kg)", "Weight (kg)")}</th>
						<th>{l("Comp. (cm)", "Length (cm)")}</th>
					</tr>
				</thead>
				<tbody>
					{sheet.map((row) => (
						<tr key={row.line}>
							<td>{row.line}</td>
							<td>{row.id}</td>
							{(["weight", "length"] as const).map((field) => (
								<td key={field}>
									<input
										inputMode="decimal"
										maxLength={5}
										value={local(row[field])}
										aria-label={`${names[field]}, ${l("linha", "row")} ${row.line}`}
										aria-invalid={wrong(field, row[field])}
										onFocus={(e) => e.target.select()}
										onChange={(e) =>
											write(row.line, field, e.target.value.replace(",", "."))
										}
									/>
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
			<div className="check-foot">
				<output aria-live="polite" data-ok={!first}>
					{first ? <CircleAlert size={17} /> : <Check size={17} />}
					{first
						? l(
								`Linha ${first.line}, ${names[first.field]}: ${local(first[first.field]) || "vazio"} fora do intervalo aceito pelo programa (${local(String(limits[first.field][0]))} a ${limits[first.field][1]}).`,
								`Row ${first.line}, ${names[first.field]}: ${local(first[first.field]) || "empty"} is outside the range the program accepts (${limits[first.field][0]} to ${limits[first.field][1]}).`,
							)
						: exported
							? l(
									"coleta.xml pronto para importar no WHO Anthro.",
									"survey.xml ready to import into WHO Anthro.",
								)
							: l("Nenhum erro. Pode exportar.", "No errors. Ready to export.")}
				</output>
				{first?.field === "length" &&
					!wrong("length", String(Number(first.length) * 100)) && (
						<button
							type="button"
							className="sim-choice"
							onClick={() =>
								write(
									first.line,
									"length",
									String(Math.round(Number(first.length) * 1000) / 10),
								)
							}
						>
							{l("Converter m para cm", "Convert m to cm")}
						</button>
					)}
				<button
					type="button"
					className="sim-action"
					aria-disabled={errors.length > 0}
					onClick={() => !errors.length && setExported(true)}
				>
					{exported && !first && <FileCheck2 size={17} aria-hidden />}
					{exported && !first
						? l("coleta.xml", "survey.xml")
						: errors.length
							? l(
									`${errors.length} ${errors.length > 1 ? "erros bloqueiam" : "erro bloqueia"} a exportação`,
									`${errors.length} ${errors.length > 1 ? "errors block" : "error blocks"} the export`,
								)
							: l("Exportar XML", "Export XML")}
				</button>
			</div>
		</div>
	);
}
