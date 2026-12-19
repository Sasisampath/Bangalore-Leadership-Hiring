import type { Edition } from "../types";
import bangalore202612 from "./bangalore-2026-12.json";

// Newest edition last. Append future Chennai / Bangalore editions here; never overwrite old ones.
export const editions = [bangalore202612 as Edition];

export const activeEdition: Edition = editions[editions.length - 1];
