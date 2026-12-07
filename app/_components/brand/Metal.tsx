import React from "react";

/**
 * One hidden SVG holding the gradient that .metal-icon strokes reference.
 * Rendered once in the root layout.
 */
export function MetalDefs() {
	return (
		<svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
			<defs>
				<linearGradient id="metal-stroke" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#f6f7f8" />
					<stop offset="35%" stopColor="#9a9ea3" />
					<stop offset="55%" stopColor="#e4e6e8" />
					<stop offset="100%" stopColor="#6f7378" />
				</linearGradient>
			</defs>
		</svg>
	);
}

/** The gr monogram struck as a brushed-metal coin. */
export function MetalMonogram({ size = 72 }: { size?: number }) {
	return (
		<span
			className="metal-coin relative inline-flex items-center justify-center rounded-full"
			style={{ width: size, height: size }}
			role="img"
			aria-label="Greg Robleto monogram"
		>
			<span className="metal-engrave block" style={{ width: size * 0.78, height: size * 0.78 }} />
		</span>
	);
}
