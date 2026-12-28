const CLOCK_SKEW_SECONDS = 3600;

/**
 * Converts an ISS feed TimeStamp to unix seconds. The TimeStamp is the day of the year,
 * counted from 1, times 24, plus the decimal hour of the day; it carries no year. The year
 * is the latest that puts the reading no more than an hour after `now`: a channel's last
 * reading can be months old, but only clock skew can put one ahead of `now`. So a reading
 * more than a year old is dated a year or more too late. The result is truncated to whole
 * seconds. NaN hours yield NaN, and infinite hours yield the infinity of the same sign.
 */
export function feedTimeToUnix(hours: number, now: Date): number {
  const latest = now.getTime() / 1000 + CLOCK_SKEW_SECONDS;
  const clockYear = now.getUTCFullYear();
  const unixInYear = (year: number) =>
    Math.trunc((hours - 24) * 3600 + Date.UTC(year, 0) / 1000);

  return (
    [unixInYear(clockYear + 1), unixInYear(clockYear)].find((unix) => unix <= latest) ??
    unixInYear(clockYear - 1)
  );
}
