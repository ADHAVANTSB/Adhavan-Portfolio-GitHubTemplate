import { existsSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const moved = [];

function moveAside(from, to) {
  if (!existsSync(path.join(root, from))) return;
  renameSync(path.join(root, from), path.join(root, to));
  moved.push([from, to]);
}

function restore() {
  for (const [from, to] of moved.reverse()) {
    if (existsSync(path.join(root, to))) {
      renameSync(path.join(root, to), path.join(root, from));
    }
  }
}

moveAside("src/app/api", ".pages-api-disabled");
moveAside("middleware.js", ".pages-middleware-disabled");
rmSync(path.join(root, ".next"), { recursive: true, force: true });
rmSync(path.join(root, "out"), { recursive: true, force: true });

try {
  const result = spawnSync(
    process.execPath,
    ["node_modules/next/dist/bin/next", "build"],
    {
      cwd: root,
      stdio: "inherit",
      env: {
        ...process.env,
        GITHUB_PAGES: "true",
        NEXT_PUBLIC_BASE_URL:
          process.env.NEXT_PUBLIC_BASE_URL ||
          "https://adhavantsb.github.io/Adhavan-Portfolio-GitHubTemplate",
        NEXT_PUBLIC_SITE_URL:
          process.env.NEXT_PUBLIC_SITE_URL ||
          "https://adhavantsb.github.io/Adhavan-Portfolio-GitHubTemplate",
        NEXT_PUBLIC_BASE_PATH: "/Adhavan-Portfolio-GitHubTemplate",
      },
    },
  );

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  } else {
    writeFileSync(path.join(root, "out", ".nojekyll"), "");
  }
} finally {
  restore();
}
