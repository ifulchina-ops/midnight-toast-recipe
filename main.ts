import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Gochujang Corn-Cheese Toast
Start: 1 thick slice milk bread.
You need: 1 Tbsp butter, 1 Tbsp gochujang, 3 Tbsp canned corn (drained), 1/3 cup shredded mozzarella.
1) Toast bread 2 min until golden, edges crisp.
2) Melt butter in a hot pan 30 sec; stir in gochujang until glossy and brick-red.
3) Add corn, toss 30 sec until it pops and shines.
4) Pile corn on toast, blanket with mozzarella; cover 60-90 sec until cheese bubbles into lace.
Eat at once: shattering crust, sweet corn bursts, molten cheese pull, then slow gochujang heat. Salty, sweet, fiery 2am comfort.`;

if (recipe.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (recipe.length < 1 || recipe.length > 600) {
  throw new Error(`entry length ${recipe.length} is outside 1-600 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
