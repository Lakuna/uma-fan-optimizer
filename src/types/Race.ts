import type Ground from "./Ground.js";
import type Month from "./Month.js";
import type MonthHalf from "./MonthHalf.js";
import type Year from "./Year.js";

/**
 * A career mode race.
 * @public
 */
export default interface Race {
	/** The distance in meters over which the race takes place. */
	readonly distance: number;

	/** The base number of fans that is earned from placing in each position in the race. */
	readonly fans: readonly number[];

	/** The ground on which the race takes place. */
	readonly ground: Ground;

	/** The half of the month on which the race occurs. */
	readonly half: MonthHalf;

	/** The ID of the race. */
	readonly id: number;

	/** The month on which the race occurs. */
	readonly month: Month;

	/** The name of the race. */
	readonly name: string;

	/** The year(s) in which the race can be attempted. */
	readonly year: Year;
}
