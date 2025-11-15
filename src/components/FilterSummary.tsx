"use client";

import { Filter } from "@/types/filter.model";
import React from "react";

interface FilterSummaryProps {
  filter?: Filter;
  className?: string;
}

const prettifyKey = (key: string) => {
  // Convert camelCase → "Camel Case"
  return key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase());
};

const FilterSummary: React.FC<FilterSummaryProps> = ({ filter, className }) => {
  if (!filter) return null;

  // Extract only entries with truthy values
  const activeEntries = Object.entries(filter)
    .filter(
      ([_, value]) => value !== null && value !== "" && value !== undefined
    )
    .map(([key, value]) => {
      // Custom rules if you want special text
      if (key === "rating") return `Rating above ${value}`;
      if (key === "cost") return `Cost: ${value}`;
      if (key === "categoryName") return `Category: ${value}`;
      if (key === "status") return `Status: ${value}`;

      // Fallback generic formatter
      return `${prettifyKey(key)}: ${value}`;
    });

  if (activeEntries.length === 0) return null;

  return (
    <div
      className={`d-flex align-items-center gap-1 flex-wrap m-2 ${className && className}`}
    >
      <strong>Filter </strong>
      {activeEntries.map((item, index) => (
        <div key={index} className="d-flex align-items-center">
          {index > 0 && <span className="mx-2 text-muted">-</span>}
          <span className="text-muted small">{item}</span>
        </div>
      ))}
    </div>
  );
};

export default FilterSummary;
