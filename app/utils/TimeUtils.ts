"use client";

import { Time } from "../config";

/**
 * Formats a clock time in the requested locale and time zone.
 * @param {number} time - The time value to parse (in seconds).
 * @param {string} locale - The locale to use for formatting the date string.
 * @param {string} timezone - The timezone to use for formatting the date string.
 * @returns {string} The formatted time, without the date.
 */
const parseTime = (time: number, locale: string, timezone: string): string => {
  // Validate that time is a finite number.
  if (!Number.isFinite(time)) {
    console.warn("parseTime: Invalid timestamp received", time);
    return "Invalid time";
  }

  // Use the constant from config instead of the literal 1000
  const dateTime = new Date(time * Time.MILLISECONDS_PER_SECOND);

  if (isNaN(dateTime.getTime())) {
    console.warn("parseTime: Date conversion failed", time);
    return "Invalid time";
  }

  return new Intl.DateTimeFormat(locale, {
    timeZone: timezone,
    timeStyle: "medium"
  }).format(dateTime);
};

/** Format an alert timestamp in the city's time zone. */
const formatDate = (timestamp: number, timezone: string): string => {
  const date = new Date(timestamp * Time.MILLISECONDS_PER_SECOND);
  const time = date.toLocaleTimeString("en-US", {
    timeZone: timezone,
    timeStyle: "short"
  });
  const day = date.toLocaleDateString("en-US", {
    timeZone: timezone,
    dateStyle: "long"
  });
  return `${time} on ${day}`;
};

export { formatDate, parseTime };
