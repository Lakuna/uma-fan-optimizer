import Aptitude from "../types/Aptitude.js";

/**
 * Determine an uma's win odds in a race.
 * @param surface - The uma's surface aptitude for the race.
 * @param distance - The uma's distance aptitude for the race.
 * @param consecutive - The number of consecutive races prior to this one.
 * @returns The uma's chances of winning the race.
 * @see {@link https://uma.guide/guides/independent-training}
 * @public
 */
export default function winOddsFor(
	consecutive: number,
	surface: Aptitude = Aptitude.A,
	distance: Aptitude = Aptitude.A
): number {
	return Math.min(
		Math.max(
			1.1 -
				0.1 * (Math.max(surface, 0) + Math.max(distance, 0)) -
				(consecutive < 2 ? 0
				: consecutive === 2 ? 0.1
				: consecutive === 3 ? 0.25
				: consecutive === 4 ? 0.35
				: 0.5),
			0
		),
		1
	);
}
