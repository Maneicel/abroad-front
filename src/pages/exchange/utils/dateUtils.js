export function getLatestWeekday() {
  const today = new Date();
  const day = today.getDay();
  if (day === 0) today.setDate(today.getDate() - 2);
  else if (day === 6) today.setDate(today.getDate() - 1);
  return today.toISOString().slice(0, 10).replace(/-/g, '');
}

export function getPreviousWeekday(dateStr) {
  const year = +dateStr.slice(0, 4);
  const month = +dateStr.slice(4, 6) - 1;
  const day = +dateStr.slice(6, 8);
  const d = new Date(year, month, day);
  do {
    d.setDate(d.getDate() - 1);
  } while (d.getDay() === 0 || d.getDay() === 6);
  return d.toISOString().slice(0, 10).replace(/-/g, '');
}