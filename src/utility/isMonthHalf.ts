import MonthHalf from "../types/MonthHalf.js";

/**
 * Determine if the given number is a month half value.
 * @param value - The number.
 * @returns Whether the number is a month half value.
 * @public
 */
export default function isMonthHalf(value: number): value is MonthHalf {
	return value in MonthHalf;
}
