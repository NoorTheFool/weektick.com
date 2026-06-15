export function getWeekKey(date: Date): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${weekNo.toString().padStart(2, '0')}`;
}

export function getWeekDays(weekKey: string): Date[] {
  const [yearStr, weekStr] = weekKey.split('-W');
  const year = parseInt(yearStr, 10);
  const week = parseInt(weekStr, 10);

  const simple = new Date(year, 0, 1 + (week - 1) * 7);
  const dow = simple.getDay();
  const ISOweekStart = simple;
  if (dow <= 4)
    ISOweekStart.setDate(simple.getDate() - simple.getDay() + 1);
  else
    ISOweekStart.setDate(simple.getDate() + 8 - simple.getDay());

  const days: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(ISOweekStart);
    d.setDate(ISOweekStart.getDate() + i);
    days.push(d);
  }
  return days;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function getWeekRange(weekKey: string): string {
  const days = getWeekDays(weekKey);
  const start = days[0];
  const end = days[6];
  return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${formatDate(end)}`;
}

export function getCurrentWeekKey(): string {
  return getWeekKey(new Date());
}

function adjustWeekKey(weekKey: string, offset: number): string {
  const [yearStr, weekStr] = weekKey.split('-W');
  const year = parseInt(yearStr, 10);
  const week = parseInt(weekStr, 10);

  let simple = new Date(year, 0, 1 + (week - 1) * 7);
  let dow = simple.getDay();
  let ISOweekStart = simple;
  if (dow <= 4)
    ISOweekStart.setDate(simple.getDate() - simple.getDay() + 1);
  else
    ISOweekStart.setDate(simple.getDate() + 8 - simple.getDay());
  
  ISOweekStart.setDate(ISOweekStart.getDate() + (offset * 7));
  return getWeekKey(ISOweekStart);
}

export function getPreviousWeekKey(weekKey: string): string {
  return adjustWeekKey(weekKey, -1);
}

export function getNextWeekKey(weekKey: string): string {
  return adjustWeekKey(weekKey, 1);
}
