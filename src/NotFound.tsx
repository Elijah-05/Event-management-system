import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="h-screen w-screen grid place-content-center bg-white">
      <div className="flex flex-col items-center">
        <div className="max-sm:max-w-[150px] max-md:max-w-[200px] max-sm:mr-4 max-w-[300px] mr-10">
          <img
            src="/image/not-found-crying.png"
            alt="page not found"
            className="w-full h-full mx-auto object-contain"
          />
        </div>
        <div className="mt-4">
          <h4 className="text-center text-2xl md:text-3xl xl:text-4xl font-semibold">
            Page Not Found
          </h4>
          <p className="text-gray-500 text-xs sm:text-sm text-center">
            The page you are requested is not found.
          </p>
        </div>
        <Link
          to="/"
          type="button"
          className="w-fit mx-auto border border-slate-100 mt-4 bg-gray-200 transition-all duration-300 py-2 px-4 rounded-lg hover:bg-gray-300 font-medium"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
