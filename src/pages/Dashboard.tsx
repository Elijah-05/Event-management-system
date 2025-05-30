import axios, { AxiosError } from "axios";
import { useEffect, useState } from "react";
import EventCard from "../components/card/EventCard";
import CustomSelect from "../components/select/CustomSelect";

interface EventType {
  id: string;
  title: string;
  description: string;
  date: string;
  status: string;
  registrationCount: number;
}

export default function Dashboard() {
  const [events, setEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedValue, setSelectedValue] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const options = [
    { value: "all", label: "All Events" },
    { value: "upcoming", label: "Upcoming" },
    { value: "ongoing", label: "Ongoing" },
    { value: "past", label: "Past" },
  ];

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get<EventType[]>(`${apiBaseUrl}/events`);
        if (response.data && Array.isArray(response.data))
          setEvents(response.data);
      } catch (error) {
        const axiosError = error as AxiosError<{ message?: string }>;

        setErrorMessage(
          axiosError.response?.data?.message ||
            axiosError.message ||
            "Failed to fetch events"
        );

        console.error("Fetch error:", axiosError);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [apiBaseUrl]);

  // Filter events by selected status and search
  const filteredEvents = events.filter((event) => {
    const statusMatch =
      selectedValue === "all" || event.status === selectedValue;
    const searchMatch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return statusMatch && searchMatch;
  });

  return (
    <div className="h-full p-4">
      <div className="h-full max-w-[1150px] mx-auto">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

        {/* Filters */}
        <header className="flex flex-col md:flex-row justify-end gap-2">
          <div className="w-full md:max-w-[400px]">
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white outline-none border border-gray-300 rounded-lg text-sm py-2 px-3 w-full focus:border-[#218c8f]"
            />
          </div>
          <CustomSelect
            options={options}
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
            placeholder="Select status"
          />
        </header>

        {/* Event grid */}
        <div className="mt-8">
          {loading ? (
            <div className="flex justify-center py-8">
              <p>Loading events...</p>
            </div>
          ) : errorMessage ? (
            <div className="flex justify-center py-8 text-red-500">
              <p>{errorMessage}</p>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="flex justify-center py-8">
              <p>No events found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
