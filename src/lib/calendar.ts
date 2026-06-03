// Google Calendar integration.
//
// Events are managed entirely in Google Calendar. Staff add an event there,
// optionally color-code it (see COLOR_TO_TYPE below), and it shows up on the
// website within an hour ‑ no code change or rebuild required.
//
// Configuration (set in .env.local locally and in the Netlify dashboard):
//   GOOGLE_CALENDAR_ID   e.g. abc123@group.calendar.google.com
//   GOOGLE_CALENDAR_KEY  a Google Cloud API key restricted to the Calendar API
//
// The calendar must be made public ("See all event details") for the API key
// to read it. Both values are read server-side only and are never exposed to
// the browser.

export type EventType = "worship" | "ministry" | "special";

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-06-07" */
  date: string;
  /** Display time, e.g. "10:30 AM", or "All day" */
  time: string;
  type: EventType;
  /** Link to the event in Google Calendar */
  link: string;
}

// Google assigns each event-color a numeric `colorId` (1–11). Assign these
// colors in Google Calendar to drive the Worship / Ministry / Special filter:
//   Blueberry / Peacock  -> Worship
//   Basil / Sage         -> Ministry
//   Grape / Tomato       -> Special
// Anything left at the calendar's default color falls back to a keyword guess,
// then to "ministry".
const COLOR_TO_TYPE: Record<string, EventType> = {
  "9": "worship", // Blueberry
  "7": "worship", // Peacock
  "10": "ministry", // Basil
  "2": "ministry", // Sage
  "3": "special", // Grape
  "11": "special", // Tomato
};

interface GoogleEvent {
  id: string;
  summary?: string;
  description?: string;
  colorId?: string;
  htmlLink?: string;
  start?: { dateTime?: string; date?: string };
}

function classify(event: GoogleEvent): EventType {
  if (event.colorId && COLOR_TO_TYPE[event.colorId]) {
    return COLOR_TO_TYPE[event.colorId];
  }
  const title = (event.summary ?? "").toLowerCase();
  if (title.includes("worship") || title.includes("service")) return "worship";
  return "ministry";
}

function toCalendarEvent(event: GoogleEvent): CalendarEvent {
  const isAllDay = !event.start?.dateTime;
  const startsAt = event.start?.dateTime ?? event.start?.date ?? "";
  const dateObj = startsAt ? new Date(startsAt) : new Date();

  return {
    id: event.id,
    title: event.summary?.trim() || "Untitled Event",
    description: event.description?.trim() || "",
    date: dateObj.toISOString().slice(0, 10),
    time: isAllDay
      ? "All day"
      : dateObj.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "America/New_York",
        }),
    type: classify(event),
    link: event.htmlLink ?? "",
  };
}

/**
 * Fetches upcoming events from Google Calendar. Returns an empty array if the
 * integration isn't configured yet or the request fails, so the page always
 * renders. Cached and revalidated hourly via Next's fetch cache.
 */
export async function getUpcomingEvents(maxResults = 50): Promise<CalendarEvent[]> {
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  const apiKey = process.env.GOOGLE_CALENDAR_KEY;

  if (!calendarId || !apiKey) {
    return [];
  }

  const url = new URL(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
      calendarId,
    )}/events`,
  );
  url.searchParams.set("key", apiKey);
  url.searchParams.set("timeMin", new Date().toISOString());
  url.searchParams.set("singleEvents", "true"); // expand recurring events
  url.searchParams.set("orderBy", "startTime");
  url.searchParams.set("maxResults", String(maxResults));

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) {
      console.error("Google Calendar fetch failed:", res.status);
      return [];
    }
    const data = (await res.json()) as { items?: GoogleEvent[] };
    return (data.items ?? []).map(toCalendarEvent);
  } catch (error) {
    console.error("Google Calendar fetch error:", error);
    return [];
  }
}

const publicId = () => encodeURIComponent(process.env.GOOGLE_CALENDAR_ID ?? "");

/** "Add to Google Calendar" subscribe link, or "" if unconfigured. */
export function getSubscribeUrl(): string {
  const id = publicId();
  return id ? `https://calendar.google.com/calendar/render?cid=${id}` : "";
}

/** Public iCal (.ics) feed for Apple Calendar / Outlook, or "" if unconfigured. */
export function getIcsUrl(): string {
  const id = publicId();
  return id ? `https://calendar.google.com/calendar/ical/${id}/public/basic.ics` : "";
}
