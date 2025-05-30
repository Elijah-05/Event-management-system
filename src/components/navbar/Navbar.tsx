import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#218c8f]">
      <div className="max-w-[1150px] mx-auto flex justify-between py-4 max-lg:px-3">
        <Link to="/" className="text-white font-semibold text-xl">
          Event Logo
        </Link>
        <ul className="flex items-center text-white gap-4">
          <li className="max-sm:hidden text-slate-200 hover:text-white duration-300">
            <Link to="/" className="">
              Dashboard
            </Link>
          </li>
          <li className="text-slate-200 hover:text-white duration-300">
            <Link
              to="/create"
              className="bg-white py-2 px-2 md:px-4 rounded-md text-[#218c8f]"
            >
              Create Event
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
