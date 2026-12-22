/* The read receipt is a witness. This is my testimony. */
import fs from "node:fs";
import path from "node:path";

function excuse(): string {
  const confession =
    "I read it, panicked, drafted 14 replies, hated all of them, " +
    "then waited so long that replying now would require a press " +
    "conference and a small apology tour — so I chose silence.";
  return confession;
}

const folders = ["/output", path.join(process.cwd(), "output")];
let placed = "";
for (const folder of folders) {
  try {
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, "entry.txt"), excuse() + "\n");
    placed = folder;
    break;
  } catch {
    // try the next folder
  }
}
console.log(`excuse filed under ${placed}: ${excuse().length} chars`);
