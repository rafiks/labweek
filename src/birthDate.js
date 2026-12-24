/**
 * Read the year and month from a date input value ("YYYY-MM-DD").
 * The text is split directly because new Date("YYYY-MM-DD") means midnight UTC,
 * which is still the previous day in US time zones.
 */
export function parseBirthDate(value) {
  const [birthYear, birthMonth] = value.split('-').map(Number);
  return { birthYear, birthMonth };
}
