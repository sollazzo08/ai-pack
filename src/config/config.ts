import path from "path";
import { DistillConfig } from "../types/config";
import { defaultConfigOptions } from "./defaults";

export function createConfig(rootDir: string): DistillConfig {

  const absoluteRoot = path.resolve(rootDir);
  const outputFile = path.join(absoluteRoot, defaultConfigOptions.defaultOutputFileName);

  const defaultConfig = {
    rootDir:absoluteRoot,
    outputFile: outputFile,
    maxFileBytes: defaultConfigOptions.maxFileBytes,
    maxTotalBytes: defaultConfigOptions.maxTotalBytes

  }
  return defaultConfig
}
