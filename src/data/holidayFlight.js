// Rivet's Holiday Flight (src/components/HolidayFlight.astro) and the homepage button that points to it are on the
// site through December 31 and leave on New Year's Day.
//
// The pages hide both once the visitor's own date reaches January 1 (HOLIDAY_FLIGHT_ENDS_LOCAL, read in the
// browser). The daily build, just after midnight UTC (.github/workflows/astro.yml), stops rendering them from
// January 2 UTC, a day later, so no time zone loses them early.

/** Year, month (0-based) and day the game leaves, in the visitor's local time. */
export const HOLIDAY_FLIGHT_ENDS_LOCAL = [2027, 0, 1];

/** True while the build should still render the game and its homepage button. */
export function showHolidayFlight(now = new Date()) {
	return now.getTime() < Date.UTC(2027, 0, 2);
}
