const parts = () =>
	document
		.getAnimations()
		.filter(
			({ id, effect }) =>
				id !== "hold" &&
				effect instanceof KeyframeEffect &&
				effect.pseudoElement?.startsWith("::view-transition"),
		);

/** Sends a page transition the other way, from the exact point where it is. The
 * parts that already ended wait for their turn, so all go back along the way they
 * came. Returns how far it was, in milliseconds, or nothing if it had no parts yet. */
export function turn(direction: 1 | -1) {
	const moving = parts();
	if (!moving.length) return;
	// The clock of the page stops while a script runs: read from it, the time lost
	// until now would be skipped at once.
	const now = performance.now();
	const elapsed = Math.max(0, ...moving.map((a) => Number(a.currentTime)));
	for (const animation of moving) {
		const at =
			animation.playState === "finished"
				? direction < 0
					? elapsed
					: 0
				: Number(animation.currentTime);
		animation.playbackRate = direction;
		animation.startTime = now - at * direction;
	}
	return elapsed;
}

/** Keeps the pictures of a transition on screen after its parts end, until the
 * page under them is the right one. */
export const hold = () =>
	document.documentElement.animate(
		{ opacity: [1, 1] },
		{
			id: "hold",
			duration: 1000,
			iterations: Number.POSITIVE_INFINITY,
			pseudoElement: "::view-transition",
		},
	);
