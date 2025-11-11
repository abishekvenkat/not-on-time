export function getApproximateTime(): string {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();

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
