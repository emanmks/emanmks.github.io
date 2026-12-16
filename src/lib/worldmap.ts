/**
 * A world map with no dependency and no map data.
 *
 * Coarse continent outlines are point-in-polygon tested against a grid, and
 * the hits become a dot matrix. It is nobody's idea of a survey, but it is
 * unmistakably Earth at a glance, which is the whole requirement. Everything
 * here runs at build time; nothing ships but the resulting path string.
 */

export const COLS = 70;
export const ROWS = 28;
const LON0 = -180;
const LON1 = 180;
const LAT0 = 76;
const LAT1 = -50;

type Ring = [number, number][];

const LAND: Ring[] = [
	// Greenland
	[[-55, 60], [-45, 60], [-20, 70], [-20, 82], [-40, 83], [-60, 80], [-70, 76]],
	// North America
	[[-168, 66], [-140, 70], [-125, 70], [-95, 74], [-80, 73], [-60, 60], [-55, 50],
	 [-65, 45], [-70, 42], [-75, 35], [-81, 25], [-97, 26], [-105, 20], [-115, 30],
	 [-125, 40], [-130, 55], [-140, 60]],
	// Central America
	[[-105, 20], [-95, 15], [-83, 8], [-78, 8], [-82, 15], [-92, 18]],
	// South America
	[[-78, 8], [-70, 12], [-60, 10], [-50, 0], [-35, -5], [-38, -15], [-48, -25],
	 [-58, -35], [-62, -42], [-68, -53], [-75, -50], [-72, -40], [-71, -30],
	 [-70, -18], [-80, -5]],
	// Africa
	[[-17, 15], [-10, 28], [0, 35], [10, 37], [25, 32], [35, 30], [43, 12], [51, 12],
	 [42, -2], [40, -15], [35, -25], [25, -34], [18, -34], [12, -18], [9, 4], [0, 5], [-8, 5]],
	// Eurasia
	[[-10, 36], [-9, 44], [0, 50], [5, 53], [10, 58], [15, 68], [28, 71], [40, 68],
	 [60, 70], [75, 73], [100, 76], [115, 74], [130, 72], [145, 70], [160, 68],
	 [170, 66], [180, 65], [180, 60], [170, 60], [160, 58], [150, 50], [140, 45],
	 [130, 42], [126, 37], [122, 30], [120, 22], [108, 18], [105, 10], [100, 8],
	 [97, 16], [92, 21], [88, 22], [80, 13], [77, 8], [72, 20], [65, 25], [60, 22],
	 [55, 25], [48, 30], [45, 37], [35, 37], [28, 41], [20, 40], [12, 38], [8, 44], [0, 43]],
	// British Isles
	[[-10, 51], [-6, 55], [-5, 58], [-2, 58], [0, 53], [-5, 50]],
	// Japan
	[[130, 31], [135, 34], [140, 36], [142, 41], [145, 44], [141, 45], [138, 37], [133, 33]],
	// Indonesian archipelago
	[[95, 5], [105, -5], [115, -8], [125, -9], [135, -5], [140, -8], [133, 0],
	 [125, 1], [118, 5], [110, 2], [100, 2]],
	// Philippines
	[[120, 6], [126, 8], [126, 18], [121, 19], [119, 12]],
	// Australia
	[[113, -22], [115, -32], [118, -35], [130, -32], [138, -35], [145, -38], [150, -37],
	 [153, -28], [148, -20], [142, -11], [135, -12], [130, -11], [126, -14], [120, -18]],
	// New Zealand
	[[166, -46], [174, -41], [178, -37], [173, -34], [168, -44]],
	// Madagascar
	[[43, -12], [50, -15], [48, -25], [44, -25]],
];

function inside(x: number, y: number, ring: Ring): boolean {
	let hit = false;
	for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
		const [xi, yi] = ring[i];
		const [xj, yj] = ring[j];
		if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
	}
	return hit;
}

/** lon/lat to viewBox units. Shared by the dots and every marker. */
export function project(lon: number, lat: number): [number, number] {
	return [
		((lon - LON0) / (LON1 - LON0)) * COLS,
		((LAT0 - lat) / (LAT0 - LAT1)) * ROWS,
	];
}

/** One path of small squares — cheaper than 600-odd elements. */
export function landPath(size = 0.6): string {
	const off = (1 - size) / 2;
	const parts: string[] = [];
	for (let cy = 0; cy < ROWS; cy++) {
		for (let cx = 0; cx < COLS; cx++) {
			const lon = LON0 + ((cx + 0.5) / COLS) * (LON1 - LON0);
			const lat = LAT0 + ((cy + 0.5) / ROWS) * (LAT1 - LAT0);
			if (!LAND.some((r) => inside(lon, lat, r))) continue;
			parts.push(`M${(cx + off).toFixed(2)} ${(cy + off).toFixed(2)}h${size}v${size}h-${size}z`);
		}
	}
	return parts.join('');
}

/** Quadratic arc, bowed perpendicular to the great-circle-ish straight line. */
export function arcPath(
	from: [number, number],
	to: [number, number],
	bow = 0.22
): string {
	const [x1, y1] = from;
	const [x2, y2] = to;
	const dx = x2 - x1;
	const dy = y2 - y1;
	const mx = (x1 + x2) / 2;
	const my = (y1 + y2) / 2;
	// Perpendicular offset, always bowing "up" so arcs read consistently.
	const len = Math.hypot(dx, dy) || 1;
	const cx = mx + (dy / len) * len * bow * (dx >= 0 ? -1 : 1);
	const cy = my - (dx / len) * len * bow * (dx >= 0 ? -1 : 1);
	return `M${x1.toFixed(2)} ${y1.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}
