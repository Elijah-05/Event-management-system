import * as yup from "yup";

const createEventSchema = yup.object({
  title: yup
    .string()
    .max(80, "Title must be at most 80 characters")
    .required("Title is required"),
  description: yup
    .string()
    .max(500, "Description must be at most 500 characters")
    .required("Description is required"),
  date: yup.date().required("Date is required").typeError("Invalid date"),
  status: yup
    .string()
    .oneOf(["upcoming", "ongoing"], "Invalid status")
    .required("Status is required"),
});

export { createEventSchema };
