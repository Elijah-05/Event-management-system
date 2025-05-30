/* eslint-disable no-nested-ternary */
/* eslint-disable react-hooks/rules-of-hooks */
import { useEffect, useRef, useState } from "react";
import { SlArrowDown } from "react-icons/sl";
import { IoSearchOutline } from "react-icons/io5";

export interface DropDownSelectProp<T extends string> {
  label?: string;
  placeholder: string;
  selected?: string;
  list: T[];
  name: string;
  onChange: (e: React.MouseEvent<HTMLButtonElement>, value?: string) => void;
  shake?: boolean;
  error?: string | boolean;
  fitDropWidth?: boolean;
  rightDrop?: boolean;
  searchable?: boolean;
  disable?: boolean;
  isFilter?: boolean;
  emptyOptionMessage?: string;
  lightGray?: boolean;
  classNames?: string;
  dropDownClassNames?: string;
  dropClassNames?: string;
}

const singleDropDownSelect = <T extends string>({
  label,
  placeholder,
  list,
  selected,
  name,
  onChange,
  isFilter,
  error,
  shake,
  fitDropWidth,
  rightDrop,
  lightGray,
  searchable,
  emptyOptionMessage = "No options available",
  disable,
  classNames,
  dropDownClassNames,
  dropClassNames,
}: DropDownSelectProp<T>) => {
  const [isDropped, setIsDropped] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filteredList, setFilteredList] = useState<T[]>(list);
  const DROP_DOWN_REF = useRef<HTMLDivElement>(null);

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    // Filter the list based on the search query
    const filtered = list.filter((item) => item.toLowerCase().includes(query));
    setFilteredList(filtered);
  }

  function toggleDropdown(): void {
    setIsDropped(!isDropped);
    if (searchable) {
      setSearchQuery(""); // Reset search query when toggling dropdown
      setFilteredList(list); // Reset the list when dropdown is reopened
    }
  }

  function handleClickOutside(event: MouseEvent): void {
    if (
      DROP_DOWN_REF.current &&
      !DROP_DOWN_REF.current.contains(event.target as Node) &&
      isDropped &&
      !disable
    ) {
      setIsDropped(false);
    }
  }

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  });

  function handleClickInside(
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    value?: string
  ): void {
    e.stopPropagation();
    onChange(e, value);
    setTimeout(() => {
      setIsDropped(false);
    }, 10);
  }

  return (
    <div className="w-full space-y-1 md:min-w-44">
      {label && !isFilter && (
        <span className="text-xs text-theme-text_default">{label}</span>
      )}

      <div
        ref={DROP_DOWN_REF}
        className={`relative text-xs placeholder:text-text_secondary w-full rounded-2xl cursor-pointer ${
          lightGray ? "bg-[#F5F6F8]" : "bg-white"
        } ${isDropped ? "border-[#33ABFF99] bg-theme_white" : ""} ${
          disable && "bg-gray-300 opacity-35"
        } ${shake && "shake"} ${isFilter && "bg-gray-300 "} `}
      >
        <button
          name={placeholder}
          id={placeholder}
          type="button"
          onClick={() => !disable && toggleDropdown()}
          className={`h-full w-full flex justify-between items-center text-left px-4 py-[0.9063rem] border bg-theme-accent_60 ${
            isDropped ? "text-text_secondary" : ""
          } rounded-xl focus:border ${
            error ? "border-[1px] border-theme_error" : "border-theme-stroke_60"
          } ${
            !disable && `focus:border-[#33ABFF99]`
          } outline-none !bg-theme-accent_60 ${classNames} `}
        >
          <span className="text-theme-text_secondary overflow-hidden overflow-ellipsis">
            {selected
              ? selected
                  ?.slice(0, 25)
                  .concat(selected.length > 25 ? "..." : "")
                  .replace(/ /g, "\u00A0")
              : placeholder}
          </span>

          <SlArrowDown
            className={`relative text-base origin-center ${
              isDropped ? "-rotate-180" : "rotate-0"
            } duration-300 w-3 text-icon_dark dark:text-[#EDECEC] ml-2`}
          />
        </button>
        {isDropped && searchable && (
          <div className=" absolute bg-theme-bg_side left-0 w-full px-2 z-40 rounded-t-lg drop-shadow-[0_-2px_3px_rgba(0,0,0,0.1)]">
            <div className="flex items-center my-2 py-2 px-3 bg-theme-accent_60 rounded-lg">
              <IoSearchOutline className="w-5 h-5 ml-1" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                id={name}
                onChange={handleSearch}
                className="w-full px-3 py-2 bg-theme-accent_60 text-xs border-none rounded-lg focus:outline-none"
              />
            </div>
          </div>
        )}
        {isDropped && (
          <div
            id="dropdown-container"
            className={`dropdown-container absolute ${
              searchable ? "top-[105px] pt-2" : "rounded-t-lg"
            }  ${rightDrop && "right-0"} ${fitDropWidth ? "w-fit" : "w-full"} ${
              list.length > 5 && "h-[200px] max-h-[200px] overflow-y-scroll"
            } scrollbar z-30 mt-2 h-fit rounded-b-lg p-2 ${
              searchable && "pt-0"
            } flex flex-col gap-px drop-shadow-[0_3px_3px_rgba(0,0,0,0.1)] transition-all bg-theme-accent_100 ${dropDownClassNames}`}
          >
            {!searchable ? (
              list.length > 0 ? (
                list.map((value, index) => {
                  const id = `${value}:${index}`;
                  return (
                    <button
                      type="button"
                      id={id}
                      value={value.replace(/ /g, "\u00A0")}
                      name={name}
                      key={id}
                      onClick={(e) => !disable && handleClickInside(e, value)}
                      className={`text-theme-text_default text-left rounded-lg py-3 px-2 cursor-pointer hover:bg-theme-accent_60 h-11 ${dropClassNames}`}
                    >
                      <p className="overflow-hidden overflow-ellipsis">
                        {value.replace(/ /g, "\u00A0")}
                      </p>
                    </button>
                  );
                })
              ) : (
                <div className="w-full text-center text-theme-text_default">
                  {emptyOptionMessage}
                </div>
              )
            ) : (
              ""
            )}
            {searchable && !disable ? (
              filteredList.length > 0 ? (
                filteredList.map((value, index) => {
                  const id = `${value}:${index}`;
                  return (
                    <button
                      type="button"
                      id={id}
                      value={value}
                      name={name}
                      key={id}
                      onClick={(e) => handleClickInside(e, value)}
                      className={`text-theme-text_default text-left rounded-lg py-3 px-2 cursor-pointer hover:bg-theme-accent_60 h-11 ${dropClassNames}`}
                    >
                      <p className="overflow-hidden overflow-ellipsis">
                        {value.replace(/ /g, "\u00A0")}
                      </p>
                    </button>
                  );
                })
              ) : (
                <div className="w-full text-center text-theme-text_default">
                  {emptyOptionMessage}
                </div>
              )
            ) : (
              ""
            )}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-theme_error">{error}</p>}
    </div>
  );
};

export default singleDropDownSelect;
