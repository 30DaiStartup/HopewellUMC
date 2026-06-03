"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, Filter } from "lucide-react";
import type { CalendarEvent, EventType } from "@/lib/calendar";

type Filter = EventType | "all";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All Events" },
  { value: "worship", label: "Worship" },
  { value: "ministry", label: "Ministry Events" },
  { value: "special", label: "Special Events" },
];

function getEventTypeColor(type: EventType) {
  switch (type) {
    case "worship":
      return "bg-blue-100 text-blue-800 border-blue-300";
    case "ministry":
      return "bg-green-100 text-green-800 border-green-300";
    case "special":
      return "bg-purple-100 text-purple-800 border-purple-300";
  }
}

function formatDate(dateString: string) {
  // Parse as local date to avoid timezone day-shifting on date-only strings.
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, (month ?? 1) - 1, day ?? 1);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function EventList({ events }: { events: CalendarEvent[] }) {
  const [filterType, setFilterType] = useState<Filter>("all");

  const filteredEvents = events.filter(
    (event) => filterType === "all" || event.type === filterType,
  );

  return (
    <>
      {/* Filter controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-[#0b5a7f]" />
          <span className="font-semibold">Filter by:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilterType(value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterType === value
                  ? "bg-[#0b5a7f] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="text-center py-12">
          <CalendarIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">
            {events.length === 0
              ? "No upcoming events are posted right now. Please check back soon."
              : "No events found for this filter"}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-[#0b5a7f] transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2">
                    <div className="flex-shrink-0 pt-1">
                      <CalendarIcon className="h-5 w-5 text-[#0b5a7f]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{event.title}</h3>
                      {event.description && (
                        <p className="text-gray-600 mb-2">{event.description}</p>
                      )}
                      <div className="flex flex-wrap gap-2 items-center">
                        <span className="text-sm font-medium text-gray-700">
                          {formatDate(event.date)}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm font-medium text-gray-700">
                          {event.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getEventTypeColor(
                      event.type,
                    )}`}
                  >
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
