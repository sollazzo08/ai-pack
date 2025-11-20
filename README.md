# distill

A command-line tool that walks a codebase, filters out noise, and produces a clean, AI-friendly text snapshot of the important project files.
This makes it easier to share large or complex repositories with LLMs for analysis, debugging, or documentation without uploading the full source tree.

## Features

* Recursively scans a project directory
* Skips unnecessary or heavy folders such as `node_modules`, `.git`, `dist`, and other build artifacts
* Includes only meaningful source files (`.ts`, `.tsx`, `.js`, `.jsx`, `.json`, etc.)
* Generates relative file paths for clarity
* (Upcoming) Reads file contents with size limits to prepare a final bundled snapshot file
* (Upcoming) Outputs a single `.txt` file with section headers and code fences for AI tools

## Installation

Install globally using npm:

```
npm install -g distill
```

Or run it locally with npx:

```
npx distill .
```

## Usage

Run `distill` and pass a target directory (the current directory is the default):

```
distill .
```

Example:

```
distill ../my-project
```

The tool will:

1. Scan the directory
2. Collect relevant source files
3. Output a summary of collected paths
4. (Upcoming) Generate a bundled AI-friendly text file at the project root

## Current Output

During the early stages, distill prints:

* Absolute project root
* Output file location
* Number of matched files
* A list of relative paths for debugging

Example:

```
Scanning: /Users/user/dev/my-project
Output:   /Users/user/dev/my-project/distill-output.txt
Found 27 files:
  src/index.ts
  src/core/walker.ts
  package.json
  ...
```

## Extension Rules

Included file extensions:

* .ts
* .tsx
* .js
* .jsx
* .json

Excluded directories:

* node_modules
* .git
* dist
* build
* .next

A lot more filtering rules to come.

## Roadmap Goals

* File system walker with filtering
* Convert collected paths into `PackedFile` objects
* Read file contents with max-per-file and max-total byte limits
* Generate unified output file with headers and code fences
* Add CLI flags for customization
* Publish first stable release
