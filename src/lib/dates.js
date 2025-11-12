// Stable date formatting for SSR + client (no locale drift)
export function formatDate(iso) {
    if (!iso) return "";
    // Force UTC so timezones don't shift the day
    const d = new Date(`${iso}T00:00:00Z`);
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(d);
  }
  