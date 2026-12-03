import type Race from "../types/Race.js";

import Month from "../types/Month.js";
import MonthHalf from "../types/MonthHalf.js";
import Year from "../types/Year.js";
import races from "./races.js";

/**
 * A list of the races with the most fan yield on each turn.
 * @public
 */
const baseSchedule: (Race | undefined)[] = [];
for (const years of [
	[Year.JUNIOR],
	[Year.CLASSIC, Year.CLASSIC_OR_SENIOR],
	[Year.CLASSIC_OR_SENIOR, Year.SENIOR]
]) {
	for (const month of Object.values(Month).filter(
		(value) => typeof value === "number"
	)) {
		for (const half of Object.values(MonthHalf).filter(
			(value) => typeof value === "number"
		)) {
			baseSchedule.push(
				races
					.filter(
						(value) =>
							years.includes(value.year) &&
							value.month === month &&
							value.half === half
					)
					.sort((a, b) => a.id - b.id)
					.sort((a, b) => b.distance - a.distance)
					.sort((a, b) => (b.fans[0] ?? 0) - (a.fans[0] ?? 0))[0]
			);
		}
	}
}

while (typeof baseSchedule[0] === "undefined" && baseSchedule.length) {
	baseSchedule.shift();
}

while (
	typeof baseSchedule[baseSchedule.length - 1] === "undefined" &&
	baseSchedule.length
) {
	baseSchedule.pop();
}

export default baseSchedule;
