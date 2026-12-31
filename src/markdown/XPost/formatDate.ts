export function formatPostDate(date: string, quoted: boolean, timeZone?: 'UTC') {
  const timestamp = new Date(date);
  const day = timestamp.toLocaleDateString('en-US', {
    timeZone,
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  if (quoted) return day;

  const time = timestamp.toLocaleTimeString('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
  });

  return `${time}${timeZone ? ' UTC' : ''} · ${day}`;
}
