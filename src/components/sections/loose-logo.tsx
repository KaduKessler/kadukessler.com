import {
	type RefObject,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import { monogramPaths } from "@/components/ui/monogram";
import { useTouchHaptics } from "@/lib/use-touch-haptics";
import "./loose-logo.css";

const CLICKS = 5;
/** Left alone this long, the letters go home by themselves. */
const IDLE_MS = 10000;
/** Clicks further apart than this start the charge over. */
const COMBO_MS = 700;

/** Horizontal slice of the 256×190 monogram that each letter occupies. */
const letters = [
	{ d: monogramPaths[0], left: 0, width: 193 },
	{ d: monogramPaths[1], left: 134, width: 122 },
];

const FLIGHT_MS = 720;
const STAGGER_MS = 130;
/** Change in acceleration between two readings (m/s²) that counts as a shake. */
const SHAKE = 14;

/** iOS only hands out motion readings if asked from inside a tap. */
function askForMotion() {
	const motion = window.DeviceMotionEvent as
		| (typeof DeviceMotionEvent & {
				requestPermission?: () => Promise<string>;
		  })
		| undefined;
	if (matchMedia("(pointer: coarse)").matches)
		// Refusing just means the letters ignore shaking.
		motion?.requestPermission?.().catch(() => {});
}

type Flight = {
	x: number;
	y: number;
	w: number;
	h: number;
	angle: number;
	at: number;
	landed: boolean;
};

/** Pulls back before leaving and overshoots a little before settling. */
function inOutBack(p: number) {
	const c = 1.9;
	return p < 0.5
		? ((2 * p) ** 2 * ((c + 1) * 2 * p - c)) / 2
		: ((2 * p - 2) ** 2 * ((c + 1) * (p * 2 - 2) + c) + 2) / 2;
}

/** Page blocks the letters can land on. Only their top edge is solid, so a
 *  letter is never trapped inside one. */
const LEDGES = "main[data-origin] :is(.origin-panel, .hp-card, .hp-row)";

/** The two letters as bodies that fall, bounce and can be thrown around. */
function Letters({
	logo,
	gather,
	close,
}: {
	logo: RefObject<SVGSVGElement | null>;
	/** Filled in here so the hero button can call the letters back. */
	gather: RefObject<() => void>;
	close: () => void;
}) {
	const refs = useRef<(SVGSVGElement | null)[]>([]);
	const { triggerTap } = useTouchHaptics();
	const tap = useRef(triggerTap);
	tap.current = triggerTap;

	useEffect(() => {
		const mark = logo.current;
		if (!mark) return;
		const rect = mark.getBoundingClientRect();
		const k = rect.width / 256;
		// Never smaller than this, so a finger can grab them.
		const scale = Math.max(k, 0.5);
		mark.style.opacity = "0.14";
		const bodies = letters.map((letter, i) => ({
			x: rect.left + letter.left * k,
			y: rect.top,
			vx: i ? 260 : -90,
			vy: -520 - i * 90,
			angle: 0,
			spin: i ? 190 : -150,
			w: letter.width * scale,
			h: 190 * scale,
			held: false,
			docked: false,
		}));
		const ledges = [...document.querySelectorAll(LEDGES)];
		let lastScroll = scrollY;
		// The letters start overlapped, so they only collide once apart.
		let apart = false;
		let returning = false;
		// Where each letter took off from on its way home.
		const flights: (Flight | undefined)[] = [];
		let touched = performance.now();
		let frame = 0;
		let last = performance.now();
		gather.current = () => {
			returning = true;
		};

		const squash = (i: number, speed: number) => {
			if (speed < 500) return;
			refs.current[i]?.firstElementChild?.animate(
				[{ transform: "scale(1.14, 0.84)" }, { transform: "none" }],
				{ duration: 180, easing: "ease-out" },
			);
			if (speed > 900) tap.current();
		};

		/** Bounces a falling letter off a surface at height `top`. */
		const land = (i: number, top: number) => {
			const b = bodies[i];
			squash(i, b.vy);
			b.y = top - b.h;
			b.vy *= -0.5;
			if (Math.abs(b.vy) < 90) b.vy = 0;
			b.vx *= 0.9;
			b.spin = 0;
			// Settle flat, either way up.
			b.angle += (Math.round(b.angle / 180) * 180 - b.angle) * 0.2;
		};

		const collide = () => {
			const [a, b] = bodies;
			// The slanted shapes fill less than their boxes.
			const inset = a.w * 0.12;
			const x = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) - inset * 2;
			const y = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) - inset;
			if (x <= 0 || y <= 0) {
				apart = true;
				return;
			}
			if (!apart || a.docked || b.docked) return;
			if (x < y) {
				const side = a.x < b.x ? 1 : -1;
				if (!a.held) a.x -= (side * x) / 2;
				if (!b.held) b.x += (side * x) / 2;
				const [va, vb] = [a.vx, b.vx];
				if (!a.held) a.vx = vb * 0.8;
				if (!b.held) b.vx = va * 0.8;
				return;
			}
			const [top, under] = a.y < b.y ? [a, b] : [b, a];
			if (top.held) return;
			top.y -= y;
			const speed = top.vy - under.vy;
			if (speed <= 0) return;
			squash(bodies.indexOf(top), speed);
			if (!under.held) under.vy += speed * 0.3;
			top.vy = speed > 120 ? -speed * 0.35 : 0;
		};

		const loop = (now: number) => {
			const dt = Math.min(0.02, (now - last) / 1000);
			last = now;
			const scrolled = scrollY - lastScroll;
			lastScroll = scrollY;
			if (bodies.some((b) => b.held)) touched = now;
			else if (now - touched > IDLE_MS) returning = true;
			const target = mark.getBoundingClientRect();
			const tops = ledges.map((el) => el.getBoundingClientRect());
			let home = true;
			bodies.forEach((b, i) => {
				if (returning && !b.docked && !b.held) {
					// The left letter leaves first, the other slots in after it.
					flights[i] ??= { ...b, at: now + i * STAGGER_MS, landed: false };
					const from = flights[i];
					const p = Math.min(1, Math.max(0, (now - from.at) / FLIGHT_MS));
					const move = inOutBack(p);
					const x = target.left + letters[i].left * k;
					const lift = Math.min(
						120,
						40 + Math.hypot(x - from.x, target.top - from.y) * 0.2,
					);
					b.x = from.x + (x - from.x) * move;
					b.y =
						from.y +
						(target.top - from.y) * move -
						Math.sin(Math.PI * p) * lift;
					b.w = from.w + (letters[i].width * k - from.w) * p;
					b.h = from.h + (190 * k - from.h) * p;
					// One full turn, finished just before touching down.
					const start = ((((from.angle + 180) % 360) + 360) % 360) - 180;
					b.angle = (start + (i ? 360 : -360)) * (1 - p) ** 3;
					if (p === 1 && !from.landed) {
						from.landed = true;
						squash(i, 600);
						tap.current();
					}
					// Leave time for the landing squash to play.
					if (now - from.at < FLIGHT_MS + 140) home = false;
					return;
				}
				if (b.docked) {
					const x = target.left + letters[i].left * k;
					b.w += (letters[i].width * k - b.w) * 0.18;
					b.h += (190 * k - b.h) * 0.18;
					b.x += (x - b.x) * 0.18;
					b.y += (target.top - b.y) * 0.18;
					// Turn back the short way round.
					b.angle = ((((b.angle + 180) % 360) + 360) % 360) - 180;
					b.angle *= 0.82;
					if (Math.hypot(x - b.x, target.top - b.y) > 0.8) home = false;
					return;
				}
				home = false;
				if (b.held) return;
				const bottom = b.y + b.h;
				b.vy += 1900 * dt;
				b.x += b.vx * dt;
				b.y += b.vy * dt;
				b.angle += b.spin * dt;
				const right = document.documentElement.clientWidth - b.w;
				if (b.x < 0 || b.x > right) {
					b.x = b.x < 0 ? 0 : right;
					b.vx *= -0.7;
				}
				if (b.y + b.h > innerHeight) {
					land(i, innerHeight);
					return;
				}
				if (b.vy <= 0) return;
				for (const r of tops) {
					if (
						r.top > b.h * 0.6 &&
						b.x + b.w * 0.75 > r.left &&
						b.x + b.w * 0.25 < r.right &&
						// Was above the edge last frame, wherever the page was then.
						bottom <= r.top + Math.max(0, scrolled) + 2 &&
						b.y + b.h >= r.top
					) {
						land(i, r.top);
						return;
					}
				}
			});
			if (!returning) collide();
			bodies.forEach((b, i) => {
				const el = refs.current[i];
				if (!el) return;
				el.style.width = `${b.w}px`;
				el.style.height = `${b.h}px`;
				el.style.transform = `translate(${b.x}px, ${b.y}px) rotate(${b.angle}deg)`;
			});
			if (!home) {
				frame = requestAnimationFrame(loop);
				return;
			}
			mark.animate([{ scale: "1.18" }, { scale: "0.95" }, { scale: "1" }], {
				duration: 360,
				easing: "ease-out",
			});
			tap.current();
			close();
		};
		frame = requestAnimationFrame(loop);

		const listeners = new AbortController();
		const { signal } = listeners;
		bodies.forEach((b, i) => {
			const el = refs.current[i];
			if (!el) return;
			let from = { x: 0, y: 0, t: 0 };
			const read = (e: PointerEvent) => ({
				x: e.clientX,
				y: e.clientY,
				t: e.timeStamp,
			});
			el.addEventListener(
				"pointerdown",
				(e) => {
					el.setPointerCapture(e.pointerId);
					b.held = true;
					touched = performance.now();
					b.docked = false;
					// Catching a letter mid-flight calls the return off.
					returning = false;
					flights.length = 0;
					b.vx = b.vy = b.spin = 0;
					from = read(e);
				},
				{ signal },
			);
			el.addEventListener(
				"pointermove",
				(e) => {
					if (!b.held) return;
					const dt = Math.max(0.008, (e.timeStamp - from.t) / 1000);
					const dx = e.clientX - from.x;
					const dy = e.clientY - from.y;
					b.x += dx;
					b.y += dy;
					b.vx = dx / dt;
					b.vy = dy / dt;
					from = read(e);
				},
				{ signal },
			);
			const release = (e: PointerEvent) => {
				b.held = false;
				touched = performance.now();
				// Dropped close enough to its slot, it clicks into place.
				const slot = mark.getBoundingClientRect();
				const dx =
					b.x +
					b.w / 2 -
					slot.left -
					(letters[i].left + letters[i].width / 2) * k;
				const dy = b.y + b.h / 2 - slot.top - 95 * k;
				if (Math.hypot(dx, dy) < Math.max(48, slot.width * 0.6)) {
					b.docked = true;
					tap.current();
					return;
				}
				// A letter held still before letting go just drops.
				if (e.timeStamp - from.t > 80) b.vx = b.vy = 0;
				b.spin = b.vx * 0.4;
			};
			el.addEventListener("pointerup", release, { signal });
			el.addEventListener("pointercancel", release, { signal });
		});

		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") gather.current();
		};
		addEventListener("keydown", onKey, { signal });

		let felt: { x: number; y: number; z: number } | undefined;
		let shaken = 0;
		const shake = (e: DeviceMotionEvent) => {
			const a = e.accelerationIncludingGravity;
			if (a?.x == null || a.y == null || a.z == null) return;
			const was = felt;
			felt = { x: a.x, y: a.y, z: a.z };
			if (!was || e.timeStamp - shaken < 280) return;
			if (Math.hypot(a.x - was.x, a.y - was.y, a.z - was.z) < SHAKE) return;
			shaken = e.timeStamp;
			touched = performance.now();
			returning = false;
			flights.length = 0;
			bodies.forEach((b, i) => {
				if (b.held) return;
				b.docked = false;
				b.vx = (Math.random() - 0.5) * 1100;
				b.vy = -600 - Math.random() * 500;
				b.spin = (i ? 1 : -1) * (150 + Math.random() * 250);
			});
			tap.current();
		};
		addEventListener("devicemotion", shake, { signal });

		return () => {
			cancelAnimationFrame(frame);
			listeners.abort();
			mark.style.opacity = "";
		};
	}, [logo, gather, close]);

	return (
		<>
			{letters.map((letter, i) => (
				<svg
					key={letter.d}
					ref={(el) => {
						refs.current[i] = el;
					}}
					className="loose-letter"
					viewBox={`${letter.left} 0 ${letter.width} 190`}
					fill="currentColor"
					aria-hidden="true"
				>
					<path d={letter.d} />
				</svg>
			))}
		</>
	);
}

/**
 * Clicking the hero monogram charges it; the fifth quick click shakes the two
 * letters loose. Clicking the faded mark, Escape or a while of no play sends
 * them home.
 */
export function useLooseLogo(logo: RefObject<SVGSVGElement | null>) {
	const { pathname } = useLocation();
	const [loose, setLoose] = useState(false);
	const clicks = useRef(0);
	const idle = useRef<number>(undefined);
	const close = useCallback(() => setLoose(false), []);
	const gather = useRef(close);

	useEffect(() => () => clearTimeout(idle.current), []);
	// The home page stays mounted behind other routes.
	useEffect(() => {
		if (pathname !== "/") close();
	}, [pathname, close]);

	/** Spreads the two letters apart, further with each level. */
	const charge = (level: number) => {
		logo.current?.querySelectorAll("path").forEach((path, index) => {
			path.style.translate = level ? `${level * (index ? 16 : -12)}px` : "";
		});
	};

	const click = () => {
		if (loose) return gather.current();
		clearTimeout(idle.current);
		clicks.current += 1;
		if (clicks.current < CLICKS) {
			charge(clicks.current);
			idle.current = window.setTimeout(() => {
				clicks.current = 0;
				charge(0);
			}, COMBO_MS);
			return;
		}
		clicks.current = 0;
		charge(0);
		askForMotion();
		setLoose(true);
	};

	return {
		click,
		loose,
		letters: loose
			? createPortal(
					<Letters logo={logo} gather={gather} close={close} />,
					document.body,
				)
			: null,
	};
}
