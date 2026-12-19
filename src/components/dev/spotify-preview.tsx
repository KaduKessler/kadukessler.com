import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { SiSpotify } from "react-icons/si";

const endpoint = "https://spotify.kadukessler.com/user/api/KaduKessler";
type Song = {
	title: string;
	artist: string;
	cover?: string;
	href?: string;
	source: "now_playing" | "recent" | "fixed";
};
async function readSong(signal: AbortSignal): Promise<Song | null> {
	const response = await fetch(endpoint, {
		signal,
		credentials: "omit",
		referrerPolicy: "no-referrer",
		cache: "no-store",
	});
	if (!response.ok || response.status === 204) return null;
	const { track, source } = await response.json();
	if (
		!track ||
		typeof track.name !== "string" ||
		!track.name.trim() ||
		!Array.isArray(track.artists) ||
		!track.artists.length ||
		!track.artists.every((name: unknown) => typeof name === "string")
	)
		return null;
	if (source !== "now_playing" && source !== "recent" && source !== "fixed")
		return null;
	return {
		title: track.name,
		href:
			typeof track.id === "string" && /^[a-zA-Z0-9]{22}$/.test(track.id)
				? `https://open.spotify.com/track/${track.id}`
				: undefined,
		artist: track.artists.join(", "),
		cover:
			typeof track.albumArt === "string" &&
			track.albumArt.startsWith("https://i.scdn.co/image/")
				? track.albumArt
				: undefined,
		source:
			source === "now_playing" && track.isPlaying === false ? "recent" : source,
	};
}

/** Shown when the live track can't be read. */
const FALLBACK_HREF =
	"https://open.spotify.com/search/Everybody%20Wants%20to%20Rule%20the%20World%20Tears%20for%20Fears";

let cached: Song | null | undefined;

/** The track the preview shows, or the favourite song when there is none. */
export function songHref() {
	return cached?.href ?? FALLBACK_HREF;
}
let expires = 0;
let pending: Promise<Song | null> | undefined;
export function warmSong() {
	if (pending) return pending;
	if (Date.now() < expires) return Promise.resolve(cached);
	pending = readSong(AbortSignal.timeout(4500))
		.catch(() => null)
		.then((song) => {
			cached = song;
			expires = Date.now() + (song ? 30000 : 5000);
			if (song?.cover) {
				const image = new Image();
				image.referrerPolicy = "no-referrer";
				image.src = song.cover;
			}
			return song;
		})
		.finally(() => {
			pending = undefined;
		});
	return pending;
}
export function SpotifyPreview({ enabled = true }: { enabled?: boolean }) {
	const pt = useTranslation().i18n.language.startsWith("pt");
	const [song, setSong] = useState<Song | null | undefined>(() =>
		Date.now() < expires ? cached : undefined,
	);
	const [failed, setFailed] = useState("");
	useEffect(() => {
		if (!enabled) return;
		let active = true;
		let timer: number;
		async function refresh() {
			if (document.hidden) return;
			const result = await warmSong();
			if (!active || document.hidden) return;
			setSong(result);
			window.clearTimeout(timer);
			timer = window.setTimeout(
				refresh,
				Math.max(1000, expires - Date.now() + 50),
			);
		}
		function visibility() {
			window.clearTimeout(timer);
			if (document.hidden) setSong(undefined);
			else void refresh();
		}
		document.addEventListener("visibilitychange", visibility);
		void refresh();
		return () => {
			active = false;
			window.clearTimeout(timer);
			document.removeEventListener("visibilitychange", visibility);
		};
	}, [enabled]);
	const labels = {
		fixed: pt ? "Faixa fixada" : "Pinned track",
		recent: pt ? "Última ouvida" : "Last played",
		now_playing: pt ? "Ouvindo agora" : "Now playing",
	};
	return (
		<span className="spotify-preview" aria-live="polite">
			<span className="song-source">
				<SiSpotify size={15} />
				{song?.source === "now_playing" && (
					<span aria-hidden="true" className="playing-bars">
						<i />
						<i />
						<i />
					</span>
				)}
				{song
					? labels[song.source]
					: song === null
						? pt
							? "Música favorita"
							: "Favorite song"
						: "Spotify"}
			</span>
			{song !== undefined && (
				<a
					className="spotify-open"
					href={song?.href ?? FALLBACK_HREF}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={pt ? "Abrir no Spotify" : "Open in Spotify"}
				>
					<ArrowUpRight size={16} />
				</a>
			)}
			<span className="song-data" aria-busy={song === undefined}>
				<span className="album-slot">
					{song?.cover && song.cover !== failed && (
						<img
							width="54"
							height="54"
							alt=""
							referrerPolicy="no-referrer"
							src={song.cover}
							onError={() => setFailed(song.cover ?? "")}
						/>
					)}
				</span>
				{song === undefined ? (
					<span className="song-placeholder" aria-hidden="true" />
				) : (
					<span>
						<strong>
							{song?.title ?? "Everybody Wants to Rule the World"}
						</strong>
						<small>{song?.artist ?? "Tears for Fears"}</small>
					</span>
				)}
			</span>
		</span>
	);
}
