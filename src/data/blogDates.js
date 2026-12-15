// A post dated in the future is scheduled. It's in the blog page's grid with its date, but it isn't
// the featured "Latest post", and it isn't in "More from the blog" or Previous/Next, until its date.
// The site is static, so the daily build in .github/workflows/astro.yml is what features it on that
// date.

/** The start of today, UTC, the same calendar the dates on each post are shown in. */
function startOfTodayUtc(now = new Date()) {
	return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

/** True once the post's date (its UTC calendar day) has come. */
export function isPublished(post, now = new Date()) {
	const d = post.data.sortDate;
	return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) <= startOfTodayUtc(now);
}
