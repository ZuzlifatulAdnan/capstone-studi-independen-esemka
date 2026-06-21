/**
 * Format a date value into a human-friendly Indonesian date, e.g. "20 Mei 2026".
 *
 * Accepts both plain dates ("2026-05-20") and ISO datetimes
 * ("2026-05-20T00:00:00.000000Z"). Uses the UTC timezone so the stored calendar
 * date is shown identically regardless of the viewer's timezone.
 */
export function formatDate(value: string | null | undefined, fallback = ''): string {
    if (!value) return fallback;

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(date);
}

/**
 * Format a date as "YYYY-MM-DD" (suitable for an <input type="date"> value).
 */
export function toDateInput(value: string | null | undefined): string {
    if (!value) return '';

    return value.substring(0, 10);
}
