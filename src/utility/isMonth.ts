import Month from "../types/Month.js";

/**
 * Determine if the given number is a month value.
 * @param value - The number.
 * @returns Whether the number is a month value.
 * @public
 */
export default function isMonth(value: number): value is Month {
	return value in Month;
}
