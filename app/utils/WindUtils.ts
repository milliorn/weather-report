"use client";

import { Conversion, WeatherParsing } from "../config";

/**
 * Returns the standard 16-point compass direction for the given angle.
 * @param {number} direction - The wind direction angle in degrees.
 * @returns {string} - The wind direction as a string.
 * @example
 * getWindDirection(0); // "N"
 * getWindDirection(22.5); // "NNE"
 * getWindDirection(45); // "NE"
 * getWindDirection(90); // "E"
 * getWindDirection(135); // "SE"
 * getWindDirection(180); // "S"
 * getWindDirection(225); // "SW"
 * getWindDirection(270); // "W"
 * getWindDirection(315); // "NW"
 * getWindDirection(360); // "N"
 */
const getWindDirection = (direction: number): string =>
  [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW"
  ][
    Math.round(direction / WeatherParsing.WIND_DIRECTION_DIVISOR) %
      WeatherParsing.DIRECTION_SEGMENTS
  ];

/**
 * Converts speed from miles per hour to kilometers per hour.
 * @param {number} speed - The speed in miles per hour.
 * @returns {number} The speed in kilometers per hour.
 * @example
 * toKph(60); // 96
 * toKph(30); // 48
 * toKph(45); // 72
 * toKph(100); // 160
 */
const toKph = (speed: number): number =>
  Math.floor(speed * Conversion.KPH_CONVERSION_FACTOR);

/**
 * Returns the wind gust value, rounded down to the nearest integer.
 * If the wind gust value is undefined or less than 0, it returns 0.
 *
 * @param windGust - The wind gust value.
 * @returns The rounded down wind gust value.
 */
const getWindGust = (windGust?: number) =>
  typeof windGust === "undefined" || windGust < 0 ? 0 : Math.floor(windGust);

export { getWindDirection, getWindGust, toKph };
