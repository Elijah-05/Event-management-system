import axios, { AxiosError } from "axios";
import { useEffect, useState } from "react";
import EventCard from "../components/card/EventCard";
import CustomSelect from "../components/select/CustomSelect";
import { useNavigate, useSearchParams } from "react-router-dom";

interface EventType {
  id: string;
  title: string;
  description: string;
  date: string;
  status: string;
  registrationCount: number;
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

export default function Dashboard() {
  const [searchParams] = useSearchParams();
  const [events, setEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const NAVIGATE = useNavigate();
  // const [selectedValue, setSelectedValue] = useState<string>("all");
  // const [searchQuery, setSearchQuery] = useState<string>("");

  const initialStatus = searchParams.get("status") || "all";
  const initialSearch = searchParams.get("search") || "";

  const [selectedValue, setSelectedValue] = useState<string>(initialStatus);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);

  const options = [
    { value: "all", label: "All Events" },
    { value: "upcoming", label: "Upcoming" },
    { value: "ongoing", label: "Ongoing" },
    { value: "past", label: "Past" },
  ];

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedValue !== "all") params.set("status", selectedValue);
    if (searchQuery) params.set("search", searchQuery);

    // Use replace to avoid adding to browser history
    NAVIGATE(`?${params.toString()}`, { replace: true });
  }, [selectedValue, searchQuery, NAVIGATE]);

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
  }, []);

  // Filter events by selected status and search
  const filteredEvents = events.filter((event) => {
    const statusMatch =
      selectedValue === "all" || event.status === selectedValue;
    const searchMatch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return statusMatch && searchMatch;
  });

  function renderElement() {
    switch (true) {
      case loading:
        return (
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border border-slate-200"
              >
                <div className="animate-pulse space-y-3">
                  <div className="h-5 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-3 bg-slate-200 rounded"></div>
                  <div className="h-3 bg-slate-200 rounded w-5/6"></div>
                  <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                  <div className="flex justify-between pt-2">
                    <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      case Boolean(errorMessage):
        return (
          <div className="h-[50vh] grid place-content-center py-8 text-red-500">
            <p>{errorMessage}</p>
          </div>
        );
      case filteredEvents.length === 0:
        return (
          <div className="h-[50vh] grid place-content-center py-8 text-gray-600">
            <p>No Event Found</p>
          </div>
        );

      default:
        return (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
        );
    }
  }

  return (
    <div className="h-full">
      <div className=" max-w-[1150px] mx-auto">
        {/* Header and Filters for the event */}
        <header className="sticky top-14 pt-6 pb-3 bg-[#fffeff] ">
          <h1 className="text-2xl font-bold ">Dashboard</h1>
          <div className="flex flex-col md:flex-row justify-end gap-2">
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
          </div>
        </header>

        {/* Event grid */}
        <div className="mt-10">{renderElement()}</div>
      </div>
    </div>
  );
}
