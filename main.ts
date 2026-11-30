import { mkdirSync, writeFileSync } from "node:fs";

const entry = `1 KG HIGH-PROTEIN DONUTS — Makes 24 tender, pillowy rings

Mix 1000 g high-protein flour, 11 g instant yeast, 90 g sugar and 15 g salt. Add 2 large eggs (100 g), 430 g warm milk (40°C) and 1 tsp vanilla. Rest 30 minutes (autolyse), then knead 12 minutes until smooth. Work in 70 g soft butter and knead 5 minutes more. Total liquid 530 g = 53% hydration.

Proof covered 60-90 minutes at 28°C until doubled. For deeper flavour, chill overnight instead, then proof 45 minutes. Roll 1.5 cm thick, cut 24 rings, proof 30 minutes. Fry 4 at a time in oil 5 cm deep at 175°C, 2 minutes per side, until golden, so the oil stays at 175°C. Drain 2 minutes on a rack.

Brown-butter glaze: brown 40 g butter, whisk with 120 g icing sugar and 30 g milk. Cinnamon sugar: toss warm donuts in 100 g sugar mixed with 2 tsp cinnamon.

Tips: 1) Keep oil at 175°C — cool oil soaks in, hot oil burns. 2) Proof until doubled; under-proofed donuts stay dense. 3) Cool on a rack, then store airtight — they stay soft 2 days.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} characters)`);
