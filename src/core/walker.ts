import path from "path";
import fs from "fs/promises";

import { DistillConfig } from "../types/config";
import { shouldIncludeFile, shouldSkipDir } from "./filters";

export async function collectFiles(config: DistillConfig): Promise<string[]>{

    const results = [];

    async function walk(currentDir: string) {

    }

  return ["test"]
}
