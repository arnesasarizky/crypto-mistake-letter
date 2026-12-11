import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Hey,

I know that sick, quiet shame. The 3 a.m. phone glow, refreshing the app like the number might forgive you if you look again. You lost more than money: the story where you were the smart one who got in early.

Here is the only lesson I trust from mine: never put in money you need to feel okay tomorrow. Not because it makes you careful, but because it lets you sleep, and sleeping people make fewer desperate moves.

You are not ruined. You are a person who paid too much for one lesson, which is a very human price.

Put the phone in the kitchen tonight. Make tea. Let the chart move without you watching it. Tomorrow, we will still be friends in the daylight.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
console.log(letter);
console.log(`chars: ${[...letter].length}`);
