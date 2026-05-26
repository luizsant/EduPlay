import fs from "fs";
import path from "path";

const routes = {
  landing: "/",
  dashboard: "/dashboard",
  player: "/player",
  ranking: "/ranking",
  achievements: "/achievements",
};

const screens = [
  ["landing.jsx", "LandingPage", "landing-page.tsx"],
  ["dashboard.jsx", "Dashboard", "dashboard-screen.tsx"],
  ["player.jsx", "PlayerScreen", "player-screen.tsx"],
  ["achievements.jsx", "AchievementsScreen", "achievements-screen.tsx"],
  ["ranking.jsx", "RankingScreen", "ranking-screen.tsx"],
];

const header = `'use client';

import Link from "next/link";
import {
  I,
  XPBar,
  Streak,
  Sidebar,
  TopBar,
  AchievementToast,
  CourseCard,
} from "@/components/eduplay/ui";

`;

const protoDir = path.join(process.cwd(), "prototype/screens");
const outDir = path.join(process.cwd(), "src/components/screens");
fs.mkdirSync(outDir, { recursive: true });

function convert(content, exportName) {
  let code = content
    .replace(/^\/\/[^\n]*\n/, "")
    .replace(/window\.\w+\s*=\s*\w+;\s*\n?/g, "")
    .replace(/^const \w+ = \(\) => \{/m, `export function ${exportName}() {`);

  for (const [key, href] of Object.entries(routes)) {
    code = code.replaceAll(`data-goto="${key}"`, `href="${href}"`);
  }

  code = code.replace(
    /<button([^>]*?)href="([^"]+)"([^>]*)>/g,
    '<Link$1href="$2"$3>',
  );
  code = code.replace(
    /<div className="ep-logo" href="([^"]+)"([^>]*)>/g,
    '<Link href="$1" className="ep-logo"$2>',
  );
  code = code.replace(
    /<div className="ep-card ep-card-hover" href="([^"]+)"([^>]*)>/g,
    '<Link href="$1" className="ep-card ep-card-hover"$2>',
  );
  code = code.replace(
    /<div className="ep-card" href="([^"]+)"([^>]*)>/g,
    '<Link href="$1" className="ep-card"$2>',
  );
  code = code.replace(/<section href="([^"]+)"([^>]*)>/g, '<Link href="$1"$2>');

  // Pair button Link closings
  code = code.replace(
    /(<Link[^>]*className="ep-btn[^"]*"[^>]*>[\s\S]*?)<\/button>/g,
    "$1</Link>",
  );
  code = code.replace(
    /(<Link href="\/dashboard" style=\{\{ display: 'flex'[\s\S]*?)<\/button>/g,
    "$1</Link>",
  );

  // Section links -> close with </Link> before next section or closing parent
  code = code.replace(
    /(<Link href="\/ranking" style=\{[\s\S]*?)<\/section>/g,
    "$1</Link>",
  );
  code = code.replace(
    /(<Link href="\/achievements" style=\{[\s\S]*?)<\/section>/g,
    "$1</Link>",
  );

  // Hero player card
  code = code.replace(
    /(<Link href="\/player" className="ep-card" style=\{[\s\S]*?)<\/div>(\s*\n\s*\{\/\* floating)/,
    "$1</Link>$2",
  );

  return header + code;
}

for (const [src, name, out] of screens) {
  const raw = fs.readFileSync(path.join(protoDir, src), "utf8");
  fs.writeFileSync(path.join(outDir, out), convert(raw, name));
  console.log("Converted", out);
}
