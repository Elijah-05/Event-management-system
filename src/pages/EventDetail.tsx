import axios, { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DetailPageShimmer from "../components/shimmer/DetailPageShimmer";

interface EventType {
  id: string;
  title: string;
  description: string;
  date: string;
  status: string;
  registrationCount: number;
}

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [event, setEvent] = useState<EventType | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get<EventType>(
          `${apiBaseUrl}/events/${id}`
        );
        if (response.data) setEvent(response.data);
      } catch (error) {
        const axiosError = error as AxiosError<{ message?: string }>;

        if (axiosError.response?.status === 404) {
          setErrorMessage("Event not found");
        } else {
          setErrorMessage(
            axiosError.response?.data?.message ||
              axiosError.message ||
              "Failed to fetch event"
          );
        }

        console.error("Fetch error:", axiosError);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, apiBaseUrl]);

  function renderChildren() {
    switch (true) {
      case loading:
        return (
          <div className="">
            <DetailPageShimmer />
          </div>
        );
      case Boolean(errorMessage):
        return (
          <div className="h-[70vh] flex justify-center items-center">
            <p className="text-red-500">{errorMessage}</p>
          </div>
        );
      case !event:
        return (
          <div className="h-[70vh] flex justify-center items-center">
            <p>Event not found.</p>
          </div>
        );

      default:
        return (
          <div className="bg-white p-6 rounded-lg shadow border border-gray-300">
            <h1 className="text-3xl font-bold mb-4">{event.title}</h1>

            <div className="mb-4">
              <p className="text-sm text-gray-600">
                <strong>Date:</strong>{" "}
                {new Date(event.date).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Status:</strong>{" "}
                <span
                  className={`inline-block px-2 py-1 text-white rounded text-xs ${statusColor(
                    event.status
                  )} `}
                >
                  {event.status}
                </span>
              </p>
              <p className="text-sm text-gray-600">
                <strong>Registrations:</strong> {event.registrationCount}
              </p>
            </div>

            <div className="mb-4">
              <h2 className="text-lg font-semibold">Description</h2>
              <p className="text-gray-700 mt-1">{event.description}</p>
            </div>

            <div className="flex md:justify-end">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="bg-primary text-white rounded-lg py-2 px-4 hover:bg-primary/80 transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        );
    }
  }

  const statusColor = (event: string) => {
    switch (event.toLowerCase()) {
      case "upcoming":
        return "bg-primary/80"; // green for upcoming
      case "ongoing":
        return "bg-yellow-500"; // yellow for ongoing
      case "past":
        return "bg-red-500/80"; // red for past
      default:
        return "bg-gray-400"; // fallback
    }
  };

  return (
    <div className="h-full p-4">
      <div className="h-full max-w-[1150px] mx-auto py-10">
        {renderChildren()}
      </div>
    </div>
  );
}
