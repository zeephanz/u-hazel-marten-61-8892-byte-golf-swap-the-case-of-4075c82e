import fs from "node:fs";
const id = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + id, "utf8");
const out = text.replace(/[A-Za-z]/g, char => String.fromCharCode(char.charCodeAt(0)^32));
fs.writeFileSync("/output/" + id.slice(0,-3) + ".out", out);
