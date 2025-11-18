#!/usr/bin/env node

function main() {
  const args = process.argv.slice(2);
  const rootArg = args[0] ?? ".";

  console.log("ai-pack running on root:", rootArg);
}

main();
