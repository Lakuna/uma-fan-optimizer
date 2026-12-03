import Aptitude from "../types/Aptitude.js";

/**
 * Determine an uma's placement in a race if she lost. Zero-based (first place is `0`).
 * @param surface - The uma's surface aptitude for the race.
 * @param distance - The uma's distance aptitude for the race.
 * @param consecutive - The number of consecutive races prior to this one.
 * @returns The uma's placement in the race.
 * @see {@link https://uma.guide/guides/independent-training}
 * @public
 */
export default function lossPlacementFor(
	consecutive: number,
	surface: Aptitude = Aptitude.A,
	distance: Aptitude = Aptitude.A
): number {
	const aptitude = Math.max(surface, 0) + Math.max(distance, 0);
	switch (aptitude) {
		case 0: // A+/A+
			switch (consecutive) {
				case 0:
				case 1:
				case 2:
					return 0;
				case 3:
				case 4:
					return 1;
				default:
					return 3;
			}
		case 1: // A+/B
			switch (consecutive) {
				case 0:
				case 1:
					return 0;
				case 2:
				case 3:
					return 1;
				case 4:
					return 2;
				default:
					return 5;
			}
		case 2: // A+/C, B/B
			switch (consecutive) {
				case 0:
				case 1:
				case 2:
					return 1;
				case 3:
					return 2;
				case 4:
					return 3;
				default:
					return 7;
			}
		case 3: // A+/D, B/C
			switch (consecutive) {
				case 0:
				case 1:
					return 1;
				case 2:
					return 2;
				case 3:
					return 3;
				case 4:
					return 5;
				default:
					return 9;
			}
		case 4: // A+/E, B/D, C/C
			switch (consecutive) {
				case 0:
				case 1:
					return 2;
				case 2:
					return 3;
				case 3:
					return 5;
				case 4:
					return 7;
				default:
					return 11;
			}
		case 5: // A+/F, B/E, C/D
			switch (consecutive) {
				case 0:
				case 1:
					return 5;
				case 2:
					return 6;
				case 3:
					return 9;
				case 4:
					return 11;
				default:
					return 17;
			}
		case 6: // A+/G, B/F, C/E, D/D
			switch (consecutive) {
				case 0:
				case 1:
					return 11;
				case 2:
					return 13;
				default:
					return 17;
			}
		case 7: // B/G, C/F, D/E
			switch (consecutive) {
				case 0:
				case 1:
					return 14;
				case 2:
					return 16;
				default:
					return 17;
			}
		default: // C/G, D/F, E/E, or worse.
			return 17;
	}
}
