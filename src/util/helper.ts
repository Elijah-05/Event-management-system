const filterInputChange = (
  { regEx, maxLength }: { regEx: RegExp; maxLength?: number },
  e: React.ChangeEvent<HTMLInputElement>,
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
) => {
  let {
    target: { value },
  } = e;

  // Allow only letters and spaces
  value = value.replace(regEx, "");

  // Limit to 50 characters
  if (maxLength && value.length > maxLength) {
    value = value.slice(0, maxLength);
  }

  e.target.value = value; // Update the input value
  handleChange(e); // Pass the updated event to Formik
};

const trimmedText = (text: string, maxLength: number) => {
  return text.length > maxLength
    ? `${text.slice(0, maxLength).trim()}...`
    : text;
};

export { filterInputChange, trimmedText };
