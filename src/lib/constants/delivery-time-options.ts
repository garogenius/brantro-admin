export enum DeliveryTimeUnit {
  HOUR = "HOUR",
  DAY = "DAY",
  WEEK = "WEEK",
}

export const DELIVERY_TIME_UNIT_OPTIONS = [
  { value: DeliveryTimeUnit.HOUR, label: "Hour(s)" },
  { value: DeliveryTimeUnit.DAY, label: "Day(s)" },
  { value: DeliveryTimeUnit.WEEK, label: "Week(s)" },
];

/**
 * Helper to format display
 */
export const formatDeliveryTime = (
  value?: number,
  unit?: DeliveryTimeUnit | string,
) => {
  if (!value || !unit) return "";

  const label =
    unit === "HOUR"
      ? "hour"
      : unit === "DAY"
        ? "day"
        : unit === "WEEK"
          ? "week"
          : "";

  return `${value} ${label}${value > 1 ? "s" : ""}`;
};
