import type Race from "../types/Race.js";

import isGround from "./isGround.js";
import isMonth from "./isMonth.js";
import isMonthHalf from "./isMonthHalf.js";
import isYear from "./isYear.js";
import masterData from "./master-data.json" with { type: "json" };

/**
 * A collapsed version of the data from the Umamusume database.
 * ```sql
 * SELECT "single_mode_program"."id", "single_mode_program"."race_permission", "single_mode_program"."month", "single_mode_program"."half", "text_data"."text", "single_mode_fan_count"."order", "single_mode_fan_count"."fan_count", "race_course_set"."ground", "race_course_set"."distance"
 * FROM "single_mode_program"
 * LEFT OUTER JOIN "text_data"
 *   ON "single_mode_program"."race_instance_id" = "text_data"."index"
 *   AND "text_data"."category" = 28
 * LEFT OUTER JOIN "race_instance"
 *   ON "single_mode_program"."race_instance_id" = "race_instance"."id"
 * LEFT OUTER JOIN "race"
 *   ON "race_instance"."race_id" = "race"."id"
 * LEFT OUTER JOIN "race_course_set"
 *   ON "race"."course_set" = "race_course_set"."id"
 * LEFT OUTER JOIN "single_mode_fan_count"
 *   ON "single_mode_program"."fan_set_id" = "single_mode_fan_count"."fan_set_id"
 * WHERE "single_mode_program"."race_permission" <> 5
 *   AND "single_mode_program"."grade_rate_id" < 800;
 * ```
 * @see {@link https://uma.moe/tools/master-data}
 * @public
 */
// eslint-disable-next-line @typescript-eslint/prefer-readonly-parameter-types
const races: Race[] = masterData.reduce<Race[]>((out, row) => {
	const old = out.find(({ id }) => id === row.id);
	if (old) {
		// @ts-expect-error Constructing here.
		old.fans[row.order - 1] = row.fan_count;
		return out;
	}

	if (!isYear(row.race_permission)) {
		throw new Error(
			`Unhandled race permission \`${row.race_permission.toString()}\`.`
		);
	}

	if (!isMonth(row.month)) {
		throw new Error(`Unhandled month \`${row.month.toString()}\`.`);
	}

	if (!isMonthHalf(row.half)) {
		throw new Error(`Unhandled month half \`${row.half.toString()}\`.`);
	}

	if (!isGround(row.ground)) {
		throw new Error(`Unhandled ground \`${row.ground.toString()}\`.`);
	}

	const fans = [];
	fans[row.order - 1] = row.fan_count;
	out.push({
		distance: row.distance,
		fans,
		ground: row.ground,
		half: row.half,
		id: row.id,
		month: row.month,
		name: row.text,
		year: row.race_permission
	});
	return out;
}, []);

export default races;
