// Dates are stored as "YYYY-MM-DD" but only the month is meaningful.
export const monthYear = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

// Some database text starts with an emoji marker, which the design doesn't use.
export const stripEmoji = (text: string) => text.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u, "");
