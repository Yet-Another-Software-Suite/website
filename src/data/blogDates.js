// A post dated in the future is scheduled. It's in the blog page's grid with its date, but it isn't
// the featured "Latest post", and it isn't in "More from the blog" or Previous/Next, until its date.
// The site is static, so the daily build in .github/workflows/astro.yml is what features it on that
// date.
//
// A post with `hideUntilDate: true` is unlisted instead: its page works by its link, but it has no card,
// isn't in the sitemap and isn't indexed until its exact `sortDate` has passed. The build after that (the
// daily builds run at 00:05 and 08:05 UTC) lists it.

/** The start of today, UTC, the same calendar the dates on each post are shown in. */
function startOfTodayUtc(now = new Date()) {
	return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

/** True once the post's date (its UTC calendar day) has come. */
export function isPublished(post, now = new Date()) {
	const d = post.data.sortDate;
	return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) <= startOfTodayUtc(now);
}

/** False while a post with `hideUntilDate` is waiting for its `sortDate`: it gets no card and isn't indexed. */
export function isListed(post, now = new Date()) {
	return !post.data.hideUntilDate || post.data.sortDate.valueOf() <= now.valueOf();
}
