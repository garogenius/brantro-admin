import { Filter } from "./filter.model";

export function buildQueryParams(filter?: Filter): URLSearchParams {
  const queryParams = new URLSearchParams();
  Object.entries(filter || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.append(key, String(value));
    }
  });
  return queryParams;
}

export function getDiff<T extends Record<string, any>>(
  original: T,
  updated: T,
): Partial<T> {
  const changes: Partial<T> = {};

  for (const key in updated) {
    const originalValue = original[key];
    const updatedValue = updated[key];

    const isEqual =
      Array.isArray(originalValue) && Array.isArray(updatedValue)
        ? JSON.stringify(originalValue) === JSON.stringify(updatedValue)
        : originalValue === updatedValue;

    if (!isEqual) {
      changes[key] = updatedValue;
    }
  }

  return changes;
}

export function isImageUrl(url: string): boolean {
  return /\.(jpeg|jpg|gif|png|webp|bmp|svg)$/i.test(url);
}

export function formatCurrency(value: number | string | undefined): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number(value));
}

export function formatNumber(value: number | string | undefined): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  })
    .format(Number(value))
    .toString()
    .replaceAll("₦", "");
}

export function greetPerson(authenticatedUser: any) {
  const hour = new Date().getHours();
  let greeting;
  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }
  return `${greeting} ${authenticatedUser && authenticatedUser?.name ? `, ${authenticatedUser?.name?.toString().split(" ")[0]!} ` : ""}`;
}

export default function loadFile(url: string) {
  if (!url) url = "/img/logos/logo.png";

  if (
    url.toString().startsWith("/") ||
    url.toString().startsWith("blob:") ||
    url.toString().startsWith("data:")
  ) {
    return url;
  }
  if (/^https?:\/\//i.test(url)) return url;
  return `${process.env.NEXT_PUBLIC_FILE_BASE_URL}/${url}`;
}

export function formatUrl(url: string): string {
  url = loadFile(url);
  if (!url) return url;
  if (url.startsWith("blob:") || url.startsWith("data:")) {
    return url;
  }

  try {
    // Only encode the path part, not the domain
    const urlObj = new URL(url);
    urlObj.pathname = urlObj.pathname
      .split("/")
      .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
      .join("/");
    return urlObj.toString();
  } catch {
    // fallback if it's not a valid URL
    return encodeURI(url);
  }
}

// Strip HTML tags for safe plain-text rendering
export function stripHtml(input: string | undefined | null): string {
  if (!input) return "";
  try {
    // Remove tags
    const withoutTags = input.replace(/<[^>]*>/g, " ");
    // Collapse whitespace
    return withoutTags.replace(/\s+/g, " ").trim();
  } catch {
    return String(input);
  }
}

type Enumerate<
  N extends number,
  Acc extends number[] = [],
> = Acc["length"] extends N
  ? Acc[number]
  : Enumerate<N, [...Acc, Acc["length"]]>;

export type NumberRange<F extends number, T extends number> = Exclude<
  Enumerate<T>,
  Enumerate<F>
>;
