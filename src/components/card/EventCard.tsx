import { Link } from "react-router-dom";
import { trimmedText } from "../../util/helper";

interface EventCardProps {
  id: string | number;
  title: string;
  status: string;
  description: string;
  registrationCount: number;
  date: string | Date;
}

export default function EventCard({
  id,
  title,
  status,
  description,
  registrationCount,
  date,
}: EventCardProps) {
  const statusColor = () => {
    switch (status.toLowerCase()) {
      case "upcoming":
        return "bg-green-500"; // green for upcoming
      case "ongoing":
        return "bg-yellow-500"; // yellow for ongoing
      case "past":
        return "bg-red-500"; // red for past
      default:
        return "bg-gray-400"; // fallback
    }
  };
  return (
    <Link
      to={`/event/${id}`}
      type="button"
      className="p-4 flex flex-col justify-between text-left space-y-3 bg-white rounded-lg border border-slate-300 lg:hover:scale-[1.01] hover:shadow-md duration-500"
    >
      <div className="space-y-2">
        <div className="flex justify-between">
          <h4 className="font-medium">{trimmedText(title, 25)}</h4>
          <div
            className={`${statusColor()} h-fit bg-primary/70 text-xs text-white px-2 py-1 grid place-content-center rounded-sm`}
          >
            {status}
          </div>
        </div>
        <div className="">
          <p className="text-xs text-justify">
            {trimmedText(description, 250)}
          </p>
        </div>
      </div>
      <div className="flex text-sm items-center justify-between">
        <h4 className="">{registrationCount} Registered</h4>
        <p className="">{new Date(date).toLocaleDateString()}</p>
      </div>
    </Link>
  );
}
