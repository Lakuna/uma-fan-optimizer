import Year from "../types/Year.js";

/**
 * Determine if the given number is a year value.
 * @param value - The number.
 * @returns Whether the number is a year value.
 * @public
 */
export default function isYear(value: number): value is Year {
	return value in Year;
}
