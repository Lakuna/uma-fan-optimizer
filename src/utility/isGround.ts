import Ground from "../types/Ground.js";

/**
 * Determine if the given number is a ground value.
 * @param value - The number.
 * @returns Whether the number is a ground value.
 * @public
 */
export default function isGround(value: number): value is Ground {
	return value in Ground;
}
