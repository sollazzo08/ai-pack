#!/usr/bin/env node
"use strict";
function main() {
    var _a;
    const args = process.argv.slice(2);
    const rootArg = (_a = args[0]) !== null && _a !== void 0 ? _a : ".";
    console.log("ai-pack running on root:", rootArg);
}
main();
