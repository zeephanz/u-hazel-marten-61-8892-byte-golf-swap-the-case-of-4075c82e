import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const path = "/input/" + readdirSync("/input")[0];
const data = readFileSync(path);
const result = data.map((byte) => byte ^ 32 / (26 > (byte | 32) % 97));
writeFileSync(path.split("in").join("out"), result);
