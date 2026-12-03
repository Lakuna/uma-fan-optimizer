import Distance from "../types/Distance.js";

/**
 * Determine the distance categorization of the given race length in meters.
 * @param length - The length of the race in meters.
 * @returns The distance categorization of the race.
 * @public
 */
export default function distanceOfLength(length: number): Distance {
	return (
		length <= 1400 ? Distance.SPRINT
		: length <= 1800 ? Distance.MILE
		: length <= 2400 ? Distance.MEDIUM
		: Distance.LONG
	);
}
