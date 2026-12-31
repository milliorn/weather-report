import assert from "node:assert/strict";
import test from "node:test";
import { dayOfWeek } from "./MiscUtils";
import { formatDate, parseTime } from "./TimeUtils";

// The same instant is already Monday in Tokyo but still Sunday in New York.
const dt = Date.parse("2024-01-07T15:30:00Z") / 1000;
const tokyo = "Asia/Tokyo";
const newYork = "America/New_York";

test("forecast days use the city's calendar date", () => {
  assert.equal(dayOfWeek({ dt }, tokyo), "Mon, Jan 8");
  assert.equal(dayOfWeek({ dt }, newYork), "Sun, Jan 7");
});

test("alert times use the city's date and local offset", () => {
  assert.equal(formatDate(dt, tokyo), "12:30 AM on January 8, 2024");
  assert.equal(formatDate(dt, newYork), "10:30 AM on January 7, 2024");
});

test("alert times follow the city's daylight saving transition", () => {
  const start = Date.parse("2024-03-10T06:30:00Z") / 1000;
  assert.equal(formatDate(start, newYork), "1:30 AM on March 10, 2024");
  assert.equal(formatDate(start + 3600, newYork), "3:30 AM on March 10, 2024");
});

for (const locale of ["en-US", "fr-FR", "ja-JP", "ar-SA"]) {
  test(`parseTime returns only the time for ${locale}`, () => {
    const expected = new Date(dt * 1000).toLocaleTimeString(locale, {
      timeZone: tokyo
    });
    assert.equal(parseTime(dt, locale, tokyo), expected);
  });
}
