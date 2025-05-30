import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface CustomDatePickerProps {
  selectedDate: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  shake: boolean;
  error: string | boolean;
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  selectedDate,
  onChange,
  placeholder,
  shake,
  error,
}) => {
  return (
    <div className="relative w-full">
      <DatePicker
        selected={selectedDate}
        onChange={onChange}
        placeholderText={placeholder}
        dateFormat="yyyy-MM-dd"
        className={`${shake && "shake"}
          block w-full appearance-none bg-white border ${
            error ? "border-red-500" : "border-gray-300"
          } 
          px-4 py-2 rounded shadow leading-tight focus:outline-none 
          focus:border-primary
        `}
      />
    </div>
  );
};

export default CustomDatePicker;
