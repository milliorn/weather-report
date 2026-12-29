"use client";

import { Conversion, WetBulb } from "../config";

/**
 * Converts meters to miles.
 * @param meters - The distance in meters.
 * @returns The distance in miles.
 */
const getMiles = (meters: number): number =>
  meters * Conversion.MILES_CONVERSION_FACTOR;

/**
 * Converts millimeters to inches.
 * @param data - The value in millimeters to be converted.
 * @returns The converted value in inches.
 */
const mmToInches = (data: number): number => data / Conversion.MM_TO_INCHES;

const vaporPressureOffset = 243.12;

/**
 * Returns the saturation vapor pressure in hPa at temperature t (Celsius)
 */
const saturationVaporPressure = (t: number): number => {
  // Tetens formula, valid for 0 < t < 50 C
  return 6.112 * Math.exp((17.62 * t) / (vaporPressureOffset + t));
};

/**
 * Calculates wet bulb temperature in Celsius using psychrometric formula (includes pressure).
 * @param temperature - The temperature in Celsius.
 * @param relativeHumidity - The relative humidity in %.
 * @param pressure - The atmospheric pressure in hPa.
 * @returns The wet bulb temperature in Celsius, or NaN if bisection fails.
 */
const wetBulbTemperatureCelsius = (
  temperature: number,
  relativeHumidity: number,
  pressure: number
): number => {
  // Calculate actual vapor pressure
  const e = (relativeHumidity / 100) * saturationVaporPressure(temperature);

  // Psychrometric constant (hPa/C)
  const gamma = 0.00066 * pressure;

  // The residual increases from negative just above the formula's pole
  // to nonnegative at the dry bulb. Only evaluate inside that interval.
  let low = -vaporPressureOffset;
  let high = temperature;
  for (let i = 0; i < 64; i++) {
    const mid = low + (high - low) / 2;
    const residual =
      saturationVaporPressure(mid) - gamma * (temperature - mid) - e;
    if (!Number.isFinite(residual)) return NaN;
    if (residual === 0 || high - low < 1e-7) return mid;
    if (residual > 0) high = mid;
    else low = mid;
  }
  return NaN;
};

/**
 * Calculates the wet bulb temperature in Fahrenheit.
 * @param temperature - The temperature in Fahrenheit.
 * @param relativeHumidity - The relative humidity as a percentage.
 * @param pressure - The atmospheric pressure in hPa.
 * @returns The wet bulb temperature in Fahrenheit, or NaN for invalid inputs or non-convergence.
 */
const calculateWetBulbTemperature = (
  temperature: number,
  relativeHumidity: number,
  pressure: number
): number => {
  if (
    !Number.isFinite(temperature) ||
    !Number.isFinite(relativeHumidity) ||
    relativeHumidity < 0 ||
    relativeHumidity > 100 ||
    !Number.isFinite(pressure) ||
    pressure <= 0
  ) {
    return NaN;
  }

  // Convert input temperature from Fahrenheit to Celsius
  const temperatureCelsius =
    (temperature - WetBulb.FREEZING_POINT_F) *
    Conversion.CELSIUS_CONVERSION_FACTOR;

  if (temperatureCelsius <= -vaporPressureOffset) return NaN;
  if (relativeHumidity === 100) return temperature;

  const wetBulbTemperatureC = wetBulbTemperatureCelsius(
    temperatureCelsius,
    relativeHumidity,
    pressure
  );

  // Convert wet bulb temperature back to Fahrenheit
  const conversionToFahrenheit =
    wetBulbTemperatureC * Conversion.FAHRENHEIT_CONVERSION_FACTOR;

  // Add freezing point to get final result
  const wetBulbTemperatureF = conversionToFahrenheit + WetBulb.FREEZING_POINT_F;

  return wetBulbTemperatureF;
};

export { getMiles, mmToInches, calculateWetBulbTemperature };
