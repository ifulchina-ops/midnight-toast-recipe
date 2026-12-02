import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Ember Toast
Start: 1 thick slice sourdough.
You need: 1 Tbsp soft salted butter, 2 tsp brown sugar, 1/4 tsp cinnamon, 1/4 tsp chili flakes.
1) Toast sourdough until deep golden, edges crisp.
2) While piping hot, spread butter edge to edge so it melts into every pore.
3) Stir sugar, cinnamon and chili; shower over the butter, press lightly.
4) Toast 20-30 seconds on low, until the sugar glistens into a thin amber shell.
Eat at once: shattering caramel, molten butter, warm cinnamon, then a slow chili glow. Sweet, salty, fiery — three minutes, one slice.`;

if (recipe.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (recipe.length < 1 || recipe.length > 600) {
  throw new Error(`entry length ${recipe.length} is outside 1-600 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
