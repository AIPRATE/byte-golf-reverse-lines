import fs from "fs";

const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const output = text.replace(/[^\n]+/g, (line) => [...line].reverse().join(""));
fs.writeFileSync("/output/" + file.slice(0, -3) + ".out", output + (text && !text.endsWith("\n") ? "\n" : ""));
