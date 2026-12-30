const fs = require("fs");

const inputPath = process.argv[2];
if (!inputPath) {
  process.exit(1);
}

const data = fs.readFileSync(inputPath);

if (data.length === 0) {
  process.exit(0);
}

const LF = 0x0a;
const lines = [];
let start = 0;

for (let i = 0; i < data.length; i++) {
  if (data[i] === LF) {
    lines.push(data.subarray(start, i));
    start = i + 1;
  }
}

if (start < data.length) {
  lines.push(data.subarray(start));
}

const newline = Buffer.from([LF]);
const parts = [];

for (let i = lines.length - 1; i >= 0; i--) {
  parts.push(lines[i], newline);
}

process.stdout.write(Buffer.concat(parts));
