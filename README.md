## Thoughtful – Package Sorting Function

Implements `sort(width, height, length, mass)` to dispatch packages based on bulk and weight rules.

### Rules

- **Bulky**: volume ≥ 1,000,000 cm³ or any dimension ≥ 150 cm
- **Heavy**: mass ≥ 20 kg
- **Stacks**:
  - `REJECTED`: both heavy and bulky
  - `SPECIAL`: either heavy or bulky (but not both)
  - `STANDARD`: neither bulky nor heavy

### Usage

Run tests:

```bash
npm test
```

Example:

```js
import { sort } from "./src/sort.js";

console.log(sort(10, 10, 10, 1)); // "STANDARD"
console.log(sort(150, 10, 10, 5)); // "SPECIAL" (bulky)
console.log(sort(10, 10, 10, 20)); // "SPECIAL" (heavy)
console.log(sort(150, 150, 1, 25)); // "REJECTED"
```

### Notes

- All units: centimeters (dimensions), kilograms (mass)
- Inclusivity of thresholds is handled with `>=` comparisons


