import { readdirSync, readFileSync, writeFileSync } from "fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name).toString();
writeFileSync("/output/" + name.slice(0, -2) + "out", text.replace(/([^\n])([^\n])/gu, "$2$1"));
