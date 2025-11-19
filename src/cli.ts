#!/usr/bin/env node
import { createConfig } from "./config/config";

function main() {
  const args = process.argv.slice(2);
  const rootArg = args[0] ?? ".";

  try {
    const defaultConfig = createConfig(rootArg);
    console.log(defaultConfig);
  } catch (error) {
    console.log(error);
  }


  console.log("distill running on root:", rootArg);
}

main();
