"use client";

import { useState, useRef, useEffect } from "react";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Button } from "react-bootstrap";

interface FilterOption {
  label: string;
  value: string | number;
}

interface FilterButtonProps {
  options: FilterOption[];
  onSelect: (value: string | number) => void;
  title?: string;
}

const FilterButton: React.FC<FilterButtonProps> = ({
  options,
  onSelect,
  title = "Filters",
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSelect = (value: string | number) => {
    onSelect(value);
    setOpen(false);
  };

  return (
    <div className="position-relative" ref={containerRef}>
      {/* Filter Button */}
      <Button
        type="button"
        size="sm"
        className="bg-white text-dark border"
        variant="info"
        onClick={() => setOpen(!open)}
      >
        <IconifyIcon icon="solar:filter-linear" width={18} height={18} />{" "}
        {title}
      </Button>

      {/* Dropdown */}
      {open && (
        <div
          className="position-absolute mt-2 bg-white shadow rounded-3 p-2"
          style={{
            minWidth: 160,
            zIndex: 999,
            right: 0,
            border: "1px solid #eee",
          }}
        >
          {options.map((op, idx) => (
            <button
              key={idx}
              className="dropdown-item py-2 px-3 d-flex align-items-center"
              style={{ cursor: "pointer", fontSize: 14 }}
              onClick={() => handleSelect(op.value)}
            >
              {op.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterButton;
