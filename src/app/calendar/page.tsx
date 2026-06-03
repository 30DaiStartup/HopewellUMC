import { Calendar as CalendarIcon, Download, Bell } from "lucide-react";
import { EventList } from "@/components/calendar/event-list";
import { getUpcomingEvents, getSubscribeUrl, getIcsUrl } from "@/lib/calendar";

// Re-fetch from Google Calendar at most once an hour.
export const revalidate = 3600;

export const metadata = {
  title: "Calendar",
  description:
    "Upcoming worship services, ministry gatherings, and special events at Hopewell UMC in Simpsonville, SC.",
};

export default async function CalendarPage() {
  const events = await getUpcomingEvents();
  const subscribeUrl = getSubscribeUrl();
  const icsUrl = getIcsUrl();

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#0b5a7f] text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Calendar</h1>
            <p className="text-xl md:text-2xl text-white/90">
              Stay connected with upcoming events and services
            </p>
          </div>
        </div>
      </section>

      {/* Subscribe / Export */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Church Calendar</h2>
              <p className="text-gray-600 text-sm">
                Subscribe to get every event on your own calendar automatically.
              </p>
            </div>
            <div className="flex gap-2">
              {subscribeUrl && (
                <a
                  href={subscribeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-[#0b5a7f] text-white hover:bg-[#094e6d] rounded-lg transition-colors"
                >
                  <Bell className="h-4 w-4" />
                  <span>Add to Google Calendar</span>
                </a>
              )}
              {icsUrl && (
                <a
                  href={icsUrl}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Apple / Outlook (.ics)</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events List (live from Google Calendar) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
              Upcoming Events
            </h2>
            <EventList events={events} />
          </div>
        </div>
      </section>

      {/* Regular Schedule */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Weekly Schedule
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Sunday */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 text-[#0b5a7f]">Sunday</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">Sunday School</p>
                      <p className="text-sm text-gray-600">All ages</p>
                    </div>
                    <span className="text-gray-700 font-medium">9:15 AM</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">Worship Service</p>
                      <p className="text-sm text-gray-600">Traditional worship</p>
                    </div>
                    <span className="text-gray-700 font-medium">10:30 AM</span>
                  </div>
                </div>
              </div>

              {/* Wednesday */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 text-[#0b5a7f]">
                  Wednesday
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">Bible Study</p>
                      <p className="text-sm text-gray-600">Adult education</p>
                    </div>
                    <span className="text-gray-700 font-medium">6:30 PM</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">Youth Group</p>
                      <p className="text-sm text-gray-600">Grades 6-12</p>
                    </div>
                    <span className="text-gray-700 font-medium">6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
