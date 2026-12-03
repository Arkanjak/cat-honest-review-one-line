import { writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Two stars: narrates my litter box like breaking news, then gasps when I sit on the warm laundry he just folded.";

writeFileSync(join(import.meta.dirname, "entry.txt"), review + "\n", "utf8");
