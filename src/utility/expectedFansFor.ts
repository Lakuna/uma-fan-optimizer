import type Race from "../types/Race.js";

import Aptitude from "../types/Aptitude.js";
import Distance from "../types/Distance.js";
import Ground from "../types/Ground.js";
import distanceOfLength from "./distanceOfLength.js";
import lossPlacementFor from "./lossPlacementFor.js";
import winOddsFor from "./winOddsFor.js";

/**
 * Calculate the expected number of fans for running the given schedule.
 * @param race - The schedule.
 * @param dirt - The dirt aptitude of the uma.
 * @param turf - The turf aptitude of the uma.
 * @param sprint - The sprint aptitude of the uma.
 * @param mile - The mile aptitude of the uma.
 * @param medium - The medium aptitude of the uma.
 * @param long - The long aptitude of the uma.
 * @returns The number of fans.
 * @public
 */
export default function expectedFansFor(
	race: Race,
	consecutive: number,
	dirt: Aptitude = Aptitude.A,
	turf: Aptitude = Aptitude.A,
	sprint: Aptitude = Aptitude.A,
	mile: Aptitude = Aptitude.A,
	medium: Aptitude = Aptitude.A,
	long: Aptitude = Aptitude.A
): number {
	const d = distanceOfLength(race.distance);

	const surface = race.ground === Ground.DIRT ? dirt : turf;
	const distance =
		d === Distance.SPRINT ? sprint
		: d === Distance.MILE ? mile
		: d === Distance.MEDIUM ? medium
		: long;

	const winOdds = winOddsFor(consecutive, surface, distance);
	const lossPlacement = lossPlacementFor(consecutive, surface, distance);

	const [winFans] = race.fans;
	const lossFans = race.fans[lossPlacement];
	if (typeof winFans === "undefined" || typeof lossFans === "undefined") {
		throw new Error(`Missing fan count(s) in ${race.name}.`);
	}

	return winOdds * winFans + (1 - winOdds) * lossFans;
}
