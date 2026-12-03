import baseSchedule from "./utility/baseSchedule.js";
import expectedFansFor from "./utility/expectedFansFor.js";

/**
 * The number of consecutive prior races at which the penalty for further consecutive races stops growing.
 * @public
 */
const CONSECUTIVE_FOR_MAX_PENALTY = 5;

/**
 * The number of turns in the schedule.
 * @public
 */
const turns = baseSchedule.length;

/**
 * Turn numbers on which the Uma is forced to race.
 * @public
 */
const forcedRaceTurns: number[] = [];

/**
 * Turn numbers on which the Uma is forced to not race.
 * @public
 */
const forcedRestTurns: number[] = [];

// Dynamic programming caches.

/**
 * The expected number of fans that can be gained on each turn based on the number of consecutive prior races.
 * @public
 */
const scheduleValues = Array.from({ length: turns + 1 }, () =>
	Array<number>(CONSECUTIVE_FOR_MAX_PENALTY + 1).fill(0)
);

/**
 * Whether or not it is expected to yield more fans on each turn by resting than racing based on the number of consecutive prior races.
 * @public
 */
const scheduleSkips = Array.from({ length: turns }, () =>
	Array<boolean>(CONSECUTIVE_FOR_MAX_PENALTY + 1).fill(false)
);

// Calculate the maximum number of fans that can be gained on each turn by resting or racing depending on the number of consecutive prior races. Go in reverse order since each turn's possible output depends on all of the turns after it.
for (let turn = turns - 1; turn >= 0; turn--) {
	const turnValues = scheduleValues[turn];
	if (!turnValues) {
		throw new Error(`Missing turn values array at index ${turn.toString()}.`);
	}

	const nextTurnValues = scheduleValues[turn + 1];
	if (!nextTurnValues) {
		throw new Error(
			`No previously-calculated values on turn ${(turn + 1).toString()}.`
		);
	}

	const [nextTurnMaxValue] = nextTurnValues;
	if (typeof nextTurnMaxValue === "undefined") {
		throw new Error(
			`No previously-calculated maximum value on turn ${(turn + 1).toString()}.`
		);
	}

	const race = baseSchedule[turn];
	if (!race) {
		throw new Error(`No race at index ${turn.toString()}.`);
	}

	for (
		let consecutive = 0;
		consecutive <= CONSECUTIVE_FOR_MAX_PENALTY;
		consecutive++
	) {
		const nextTurnValue =
			nextTurnValues[Math.min(consecutive + 1, CONSECUTIVE_FOR_MAX_PENALTY)];
		if (typeof nextTurnValue === "undefined") {
			throw new Error(
				`No previously calculated races at index (${(turn + 1).toString()}, ${(consecutive + 1).toString()})`
			);
		}

		const raceValue =
			forcedRestTurns.includes(turn) ? -Infinity : (
				expectedFansFor(race, consecutive) + nextTurnValue
			);
		const restValue =
			forcedRaceTurns.includes(turn) ? -Infinity : nextTurnMaxValue;
		turnValues[consecutive] = Math.max(raceValue, restValue);
		(scheduleSkips[turn] ??= [])[consecutive] = restValue > raceValue;
	}
}

/**
 * Whether or not it is expected to yield more fans on each turn by resting than racing if following all of the optimal choices up to that point.
 * @public
 */
const skips: boolean[] = [];
let consecutive = 0;
for (let turn = 0; turn < turns; turn++) {
	const turnSkips = scheduleSkips[turn];
	if (!turnSkips) {
		throw new Error(
			`No previously-calculated skips on turn ${turn.toString()}.`
		);
	}

	const skip = turnSkips[consecutive];
	if (typeof skip === "undefined") {
		throw new Error(
			`No previously-calculated skip on turn ${turn.toString()} with ${consecutive.toString()} previous consecutive races.`
		);
	}

	skips.push(skip);
	consecutive =
		skip ? 0 : Math.min(consecutive + 1, CONSECUTIVE_FOR_MAX_PENALTY);
}

// eslint-disable-next-line no-console
console.info(
	`${scheduleValues[0]?.[0]?.toString() ?? "undefined"} expected fans:\n${baseSchedule.map((race, turn) => `- ${skips[turn] ? "Skip" : "Run in"} the ${race?.name ?? "undefined"}`).join("\n")}`
);
