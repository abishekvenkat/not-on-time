export function getApproximateTime(timezone?: string): string {
  const now = new Date();

  // Get hours and minutes in the specified timezone (or local if not specified)
  let hours: number;
  let minutes: number;

  if (timezone) {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
      });

      const parts = formatter.formatToParts(now);
      hours = parseInt(parts.find(p => p.type === 'hour')?.value || '0');
      minutes = parseInt(parts.find(p => p.type === 'minute')?.value || '0');
    } catch {
      // If invalid timezone, fall back to local time
      hours = now.getHours();
      minutes = now.getMinutes();
    }
  } else {
    hours = now.getHours();
    minutes = now.getMinutes();
  }

  // Convert to 12-hour format
  const hour12 = hours % 12 || 12;
  const nextHour12 = (hours + 1) % 12 || 12;
  const period = hours >= 12 ? 'PM' : 'AM';
  const nextPeriod = (hours + 1) >= 12 && (hours + 1) < 24 ? 'PM' : 'AM';

  // Simple two-category approximation
  if (minutes < 30) {
    return `${hour12} something ${period}`;
  } else {
    return `almost ${nextHour12} ${nextPeriod}`;
  }
}
