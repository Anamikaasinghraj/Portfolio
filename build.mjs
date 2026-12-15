import {stripTypeScriptTypes} from "node:module";
import {readFileSync,writeFileSync} from "node:fs";
writeFileSync("navigation.js",stripTypeScriptTypes(readFileSync("navigation.ts","utf8")));
