export const fmt = (s: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    ...options,
  }).format(new Date(s));
export const date = (s: string) =>
  fmt(s, { weekday: "short", day: "numeric", month: "short" });
export const time = (s: string) =>
  fmt(s, { hour: "numeric", minute: "2-digit" });
