export type DistillConfig = {
  rootDir: string,
  outputFile: string,
  maxFileBytes: number,
  maxTotalBytes: number
}

export type PackedFile = {
  relativePath: string,
  size: number,
  truncated: boolean,
  content: string
}


