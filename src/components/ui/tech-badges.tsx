import { type SVGProps, useId } from "react";

type BadgeProps = SVGProps<SVGSVGElement> & { size?: number | string };

/**
 * C# and .NET have no filled mark in the icon sets we use: their glyphs are
 * wordmarks that read as text next to the other logos. These draw each one
 * as a solid shape with the letters cut out, at the same weight as the rest.
 */
function Badge({
	size = "1em",
	shape,
	children,
	...props
}: BadgeProps & { shape: React.ReactNode; children: React.ReactNode }) {
	const id = useId();
	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			fill="currentColor"
			aria-hidden="true"
			{...props}
		>
			<mask id={id}>
				<g fill="#fff">{shape}</g>
				{children}
			</mask>
			<rect width="24" height="24" mask={`url(#${id})`} />
		</svg>
	);
}

export function CSharpIcon(props: BadgeProps) {
	return (
		<Badge {...props} shape={<path d="M12 1.5 21.5 7v10L12 22.5 2.5 17V7Z" />}>
			<g fill="none" stroke="#000" strokeLinecap="round">
				<path d="M12.2 9.3a3.9 3.9 0 1 0 0 5.4" strokeWidth="2.2" />
				<path
					d="M15.9 9.9v4.2M18.1 9.9v4.2M14.9 11h4.3M14.9 13h4.3"
					strokeWidth="1.1"
				/>
			</g>
		</Badge>
	);
}

export function DotnetIcon(props: BadgeProps) {
	return (
		<Badge
			{...props}
			shape={<rect x="2" y="2" width="20" height="20" rx="5" />}
		>
			<path
				transform="translate(3.6 3.6) scale(0.7)"
				fill="#000"
				d="M24 8.77h-2.468v7.565h-1.425V8.77h-2.462V7.53H24zm-6.852 7.565h-4.821V7.53h4.63v1.24h-3.205v2.494h2.953v1.234h-2.953v2.604h3.396zm-6.708 0H8.882L4.78 9.863a2.896 2.896 0 0 1-.258-.51h-.036c.032.189.048.592.048 1.21v5.772H3.157V7.53h1.659l3.965 6.32c.167.261.275.442.323.54h.024c-.04-.233-.06-.629-.06-1.185V7.529h1.372zm-8.703-.693a.868.829 0 0 1-.869.829.868.829 0 0 1-.868-.83.868.829 0 0 1 .868-.828.868.829 0 0 1 .869.829Z"
			/>
		</Badge>
	);
}
