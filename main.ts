import fs from "fs";

const rule = "Before changing a second line, make the running process print its build hash, config path, and start time; if any surprises you, you're debugging a stale copy, not the bug.";

const outDir = process.env.OUTPUT_DIR || "/output";
process.umask(0o022);
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
fs.writeFileSync(outFile, rule + "\n");
fs.chmodSync(outFile, 0o644);
