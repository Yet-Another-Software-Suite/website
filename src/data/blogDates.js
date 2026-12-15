// A post dated in the future is scheduled: its page is built, so a direct link works, but it stays
// out of the blog's listings (the featured card, the grid, "More from the blog" and Previous/Next)
// until its date. The site is static, so the daily build in .github/workflows/astro.yml is what
// brings it in on that date.

/** The start of today, UTC, the same calendar the dates on each post are shown in. */
function startOfTodayUtc(now = new Date()) {
	return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

/** True once the post's date (its UTC calendar day) has come. */
export function isPublished(post, now = new Date()) {
	const d = post.data.sortDate;
	return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) <= startOfTodayUtc(now);
}
