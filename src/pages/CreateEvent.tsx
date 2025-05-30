const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

import { Form, Formik } from "formik";
import { useState } from "react";
import { createEventSchema } from "../util/validation/ValidationSchema";
import { CustomTextInput } from "../components/form/CustomTextInput";
import { filterInputChange } from "../util/helper";
import CustomDatePicker from "../components/form/DatePicker";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router-dom";
import type { AxiosError } from "axios";
import axios from "axios";

const initialInputShakeValue = {
  title: false,
  description: false,
  date: false,
  status: false,
};

export default function CreateEvent() {
  const [shake, setShake] = useState(initialInputShakeValue);
  const NAVIGATE = useNavigate();

  return (
    <div className="h-full p-4">
      <div className="h-full max-w-[1150px] mx-auto">
        <h1 className="text-2xl font-bold mb-4 max-sm:text-center">
          Create New Event
        </h1>
        <div className="mt-6">
          <Formik
            initialValues={{
              title: "",
              description: "",
              date: "",
              status: "",
            }}
            validationSchema={createEventSchema}
            onSubmit={async (values, { resetForm, setSubmitting }) => {
              try {
                await axios.post(`${apiBaseUrl}/events`, {
                  ...values,
                  registrationCount: 0, // Initialize with 0 registrations
                });

                toast.success("Event created successfully!", {
                  position: "top-right",
                  autoClose: 3000,
                });

                resetForm();
                setTimeout(() => NAVIGATE("/"), 2000);
              } catch (error) {
                const axiosError = error as AxiosError<{ message?: string }>;

                toast.error(
                  axiosError.response?.data?.message ||
                    "Failed to create event. Please try again.",
                  {
                    position: "top-right",
                    autoClose: 3000,
                  }
                );

                console.error("Create event error:", axiosError);
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({
              values,
              touched,
              errors,
              handleChange,
              handleBlur,
              isSubmitting,
              setFieldValue,
              handleSubmit,
            }) => {
              const ERROR = {
                title: touched.title && errors.title ? errors.title : false,
                description:
                  touched.description && errors.description
                    ? errors.description
                    : false,
                date: touched.date && errors.date ? errors.date : false,
                status: touched.status && errors.status ? errors.status : false,
              };

              function handleSubmitAndCheckShake(
                e: React.FormEvent<HTMLFormElement>
              ) {
                e.preventDefault();
                handleSubmit();

                // Check for errors and set shake
                if (errors.title || !values.title) {
                  setShake((curr) => ({ ...curr, title: true }));
                }
                if (errors.description || !values.description) {
                  setShake((curr) => ({ ...curr, description: true }));
                }
                if (errors.date || !values.date) {
                  setShake((curr) => ({ ...curr, date: true }));
                }
                if (errors.status || !values.status) {
                  setShake((curr) => ({ ...curr, status: true }));
                }

                setTimeout(() => {
                  setShake(initialInputShakeValue);
                }, 600);
              }

              return (
                <Form
                  onSubmit={handleSubmitAndCheckShake}
                  className="flex flex-col gap-4"
                >
                  {/* Title */}
                  <div className="space-y-2">
                    <CustomTextInput
                      label="Event Title"
                      type="text"
                      name="title"
                      id="title"
                      placeholder="Enter event title"
                      onChange={(e) =>
                        filterInputChange(
                          { regEx: /[^a-zA-Z\s]/g, maxLength: 80 },
                          e,
                          handleChange
                        )
                      }
                      onBlur={handleBlur}
                      error={ERROR.title}
                      shake={shake.title}
                    />
                  </div>

                  {/* Description */}
                  <div className="">
                    <label htmlFor="description" className="text-sm">
                      Event Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      placeholder="Enter event description..."
                      value={values.description}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`mt-1 w-full border ${
                        ERROR.description ? "border-red-500" : "border-gray-300"
                      } outline-none focus:border-primary min-h-[100px] rounded-lg p-2 transition-all ${
                        shake.description ? "shake" : ""
                      }`}
                    />
                    {ERROR.description && (
                      <p className="text-xs text-red-500">
                        {ERROR.description}
                      </p>
                    )}
                  </div>

                  {/* Date Picker */}
                  <div className="">
                    <label htmlFor="date" className="text-sm">
                      Event Date
                    </label>
                    <CustomDatePicker
                      selectedDate={values.date ? new Date(values.date) : null}
                      onChange={(date) => {
                        if (date) {
                          setFieldValue("date", date.toISOString());
                        } else {
                          setFieldValue("date", "");
                        }
                      }}
                      placeholder="Select a date"
                      shake={shake.date}
                      error={ERROR.date}
                    />
                    {ERROR.date && (
                      <p className="mt-1 text-xs text-red-500">{ERROR.date}</p>
                    )}
                  </div>

                  {/* Status Dropdown */}
                  <div className="space-y-1">
                    <label htmlFor="status" className="text-sm">
                      Status
                    </label>
                    <select
                      id="status"
                      name="status"
                      value={values.status}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`mt-1 w-full border ${
                        ERROR.status ? "border-red-500" : "border-gray-300"
                      } outline-none focus:border-primary rounded-lg p-2 transition-all ${
                        shake.status ? "shake" : ""
                      }`}
                    >
                      <option value="" disabled>
                        Select status
                      </option>
                      <option value="upcoming">Upcoming</option>
                      <option value="ongoing">Ongoing</option>
                    </select>
                    {ERROR.status && (
                      <p className="text-xs text-red-500">{ERROR.status}</p>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="max-sm:mt-2 flex max-sm:items-center max-sm:justify-center gap-2">
                    <Link
                      to="/"
                      type="button"
                      className="bg-gray-200 rounded-lg py-2 px-4 cursor-pointer"
                    >
                      Cancel
                    </Link>
                    <button
                      type="submit"
                      className="bg-primary text-white rounded-lg py-2 px-4 cursor-pointer"
                      disabled={isSubmitting}
                    >
                      Submit
                    </button>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer />
    </div>
  );
}
