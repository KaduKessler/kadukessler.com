import { DATA_MODES, getDataMode } from "@/lib/dev-fixtures";

const LABELS = {
	demo: "Demo data",
	worst: "Worst case",
	empty: "Empty",
	one: "One",
	many: "1,000 rows",
} as const;

/** Dev-only. Reloads with `?data=<mode>` so the choice survives a refresh. */
export function DataToggle() {
	const current = getDataMode();

	function select(mode: string) {
		const url = new URL(window.location.href);
		if (mode === "demo") url.searchParams.delete("data");
		else url.searchParams.set("data", mode);
		window.location.assign(url);
	}

	return (
		<fieldset className="fixed bottom-3 left-1/2 z-[9999] flex -translate-x-1/2 gap-0.5 m-0 max-w-[calc(100vw-1rem)] overflow-x-auto rounded-lg border-0 bg-neutral-300 p-0.5 font-sans text-xs">
			{DATA_MODES.map((mode) => (
				<button
					key={mode}
					type="button"
					aria-pressed={mode === current}
					onClick={() => select(mode)}
					className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
						mode === current
							? "bg-white text-neutral-900 shadow-sm"
							: "text-neutral-600"
					}`}
				>
					{LABELS[mode]}
				</button>
			))}
		</fieldset>
	);
}
