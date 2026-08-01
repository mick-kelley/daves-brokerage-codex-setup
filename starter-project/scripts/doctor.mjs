import { execFileSync } from "node:child_process";

const checks = [
  ["node", ["--version"]],
  ["npm", ["--version"]],
  ["pnpm", ["--version"]]
];

let failed = false;

for (const [command, args] of checks) {
  try {
    const output = execFileSync(command, args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"]
    }).trim();
    console.log(`${command}: ${output}`);
  } catch {
    if (command === "pnpm") {
      console.log("pnpm: not found; optional unless the project uses it");
    } else {
      failed = true;
      console.error(`${command}: missing or not executable`);
    }
  }
}

if (process.env.CONTEXT7_API_KEY) {
  console.log("CONTEXT7_API_KEY: set");
} else {
  console.log("CONTEXT7_API_KEY: not set; often optional with hosted Context7 MCP");
}

if (process.env.NOTION_TOKEN) {
  console.log("NOTION_TOKEN: set");
} else {
  console.log("NOTION_TOKEN: not set; remote Notion MCP OAuth is preferred");
}

if (failed) {
  process.exitCode = 1;
}

