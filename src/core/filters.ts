import path from "path";

const EXCLUDED_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next"
]);

export function shouldSkipDir(name: string): boolean {
  return EXCLUDED_DIRS.has(name);
}

const INCLUDED_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".json"
]);

export function shouldIncludeFile(filePath: string): boolean {

  const extension = path.extname(filePath).toLowerCase();

  return INCLUDED_EXTENSIONS.has(extension);

};
