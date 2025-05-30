/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { PiEyeClosed } from "react-icons/pi";

interface TextInputProps {
  type?: string;
  name: string;
  value?: string;
  id?: string;
  key?: string;
  label?: string;
  placeholder?: string;
  error?: string | boolean;
  shake?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPaste?: (e: React.ClipboardEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement, Element>) => void;
  disable?: boolean;
  className?: string;
  maxNumber?: number;
  reference?: React.LegacyRef<HTMLInputElement> | undefined;
  defaultValue?: string;
}

export function CustomTextInput({
  type = "text",
  name,
  value,
  label,
  id,
  placeholder,
  error,
  shake,
  onChange,
  onBlur,
  onPaste,
  disable,
  className,
  maxNumber,
  reference,
  defaultValue,
}: TextInputProps) {
  const [showValue, setShowValue] = useState<boolean>(false);

  const showIcon = type === "password" && value;

  return (
    <div
      key={name}
      className="w-full text-theme-text_default font-jakarta space-y-1"
    >
      <label htmlFor={id} className=" space-y-1">
        {label && (
          <span className="text-sm">
            {label}
          </span>
        )}
        <div className="mt-1 relative">
          <input
            ref={reference}
            type={showValue ? "text" : type}
            placeholder={placeholder}
            name={name}
            value={value}
            max={type === "number" && maxNumber ? maxNumber : undefined}
            id={name}
            key={name}
            onChange={onChange}
            onBlur={onBlur}
            onPaste={onPaste}
            className={`text-xs w-full py-[0.9063rem] pl-4 ${
              showIcon ? "pr-8" : "pr-4"
            } rounded-xl border ${
              error
                ? "border-red-400"
                : "border-gray-300 focus:border-primary"
            } outline-none  ${shake && "shake"} ${
              disable && "bg-white opacity-35"
            } ${className}`}
            autoComplete=" "
            defaultValue={defaultValue}
            disabled={disable}
          />
          {showIcon && (
            <button
              type="button"
              onClick={() => setShowValue((cur) => !cur)}
              className="overflow-hidden"
              tabIndex={-1}
            >
              <PiEyeClosed
                className={`p-1 text-[1.125rem] box-content absolute right-2 bottom-1/2 ${
                  showValue
                    ? "translate-y-1/2 scale-100 opacity-100"
                    : "-translate-y-4 scale-0 opacity-0"
                } transition-all duration-150`}
              />
              <FaRegEye
                className={`p-1 opacity-80 box-content absolute right-2 bottom-1/2  ${
                  showValue
                    ? "scale-0 opacity-0 translate-y-6"
                    : "scale-100 opacity-100 translate-y-1/2"
                } transition-all duration-150`}
              />
            </button>
          )}
        </div>
      </label>
      {error && <p className="mt-1 indent-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
