/**
 * Determine the dispatch stack for a package based on dimensions and mass.
 * @param {number} width  - Width in centimeters
 * @param {number} height - Height in centimeters
 * @param {number} length - Length in centimeters
 * @param {number} mass   - Mass in kilograms
 * @returns {"STANDARD"|"SPECIAL"|"REJECTED"}
 */
export function sort(width, height, length, mass) {
  const volume = width * height * length;

  const isBulky = (
    volume >= 1_000_000 ||
    width >= 150 ||
    height >= 150 ||
    length >= 150
  );

  const isHeavy = mass >= 20;

  if (isBulky && isHeavy) return "REJECTED";
  if (isBulky || isHeavy) return "SPECIAL";
  return "STANDARD";
}


