export function formatDate(date: string, style: "long" | "short" = "long"): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  const year = parsed.getFullYear();
  const month = `${parsed.getMonth() + 1}`.padStart(2, "0");
  const day = `${parsed.getDate()}`.padStart(2, "0");
  if (style === "short") return `${year}.${month}.${day}`;
  return `${year} 年 ${parsed.getMonth() + 1} 月 ${parsed.getDate()} 日`;
}
