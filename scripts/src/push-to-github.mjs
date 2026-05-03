import { ReplitConnectors } from "@replit/connectors-sdk";
import fs from "node:fs";
import path from "node:path";

const connectors = new ReplitConnectors();
const OWNER = "Amynwabu";
const REPO = "makzeon-website";
const ROOT = "/home/runner/workspace";

// Directories/patterns to exclude
const EXCLUDE = new Set([
  "node_modules", ".git", "dist", ".local", "attached_assets",
  ".replit", "replit.nix", ".cache", ".npm", ".pnpm-store",
  "pnpm-lock.yaml", ".DS_Store",
]);

function shouldExclude(relPath) {
  const parts = relPath.split(path.sep);
  return parts.some(p => EXCLUDE.has(p));
}

function walkDir(dir, base = dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(base, fullPath);
    if (shouldExclude(relPath)) continue;
    if (entry.isDirectory()) {
      results.push(...walkDir(fullPath, base));
    } else {
      results.push({ fullPath, relPath });
    }
  }
  return results;
}

async function ghApi(endpoint, options = {}) {
  const resp = await connectors.proxy("github", endpoint, options);
  return { status: resp.status, data: await resp.json() };
}

async function main() {
  console.log("Scanning files...");
  const files = walkDir(ROOT);
  console.log(`Found ${files.length} files`);

  // Check if repo has any commits
  const { status: refStatus, data: refData } = await ghApi(`/repos/${OWNER}/${REPO}/git/refs/heads/main`);
  
  let baseTreeSha = null;
  let parentSha = null;

  if (refStatus === 200) {
    parentSha = refData.object.sha;
    const { data: commitData } = await ghApi(`/repos/${OWNER}/${REPO}/git/commits/${parentSha}`);
    baseTreeSha = commitData.tree.sha;
    console.log(`Existing main branch found, parent commit: ${parentSha}`);
  } else {
    console.log("No existing commits — creating initial commit");
  }

  // Create blobs for all files
  console.log("Creating blobs...");
  const treeItems = [];
  let count = 0;

  for (const { fullPath, relPath } of files) {
    try {
      const content = fs.readFileSync(fullPath);
      const isText = isTextFile(fullPath, content);
      
      let blobReq;
      if (isText) {
        blobReq = { content: content.toString("utf8"), encoding: "utf-8" };
      } else {
        blobReq = { content: content.toString("base64"), encoding: "base64" };
      }

      const { data: blob } = await ghApi(`/repos/${OWNER}/${REPO}/git/blobs`, {
        method: "POST",
        body: JSON.stringify(blobReq),
      });

      treeItems.push({ path: relPath, mode: "100644", type: "blob", sha: blob.sha });
      count++;
      if (count % 20 === 0) console.log(`  ${count}/${files.length} blobs created...`);
    } catch (err) {
      console.warn(`  Skipping ${relPath}: ${err.message}`);
    }
  }

  console.log(`Created ${treeItems.length} blobs`);

  // Create tree
  console.log("Creating tree...");
  const treeBody = { tree: treeItems };
  if (baseTreeSha) treeBody.base_tree = baseTreeSha;

  const { data: treeData } = await ghApi(`/repos/${OWNER}/${REPO}/git/trees`, {
    method: "POST",
    body: JSON.stringify(treeBody),
  });
  console.log("Tree SHA:", treeData.sha);

  // Create commit
  console.log("Creating commit...");
  const commitBody = {
    message: "feat: MakZeon corporate website — Neo-Industrial Futurism design\n\nFull multi-page website with Home, About, Services, Projects, Insights, Contact, and 404 pages.\nBuilt with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Wouter routing.",
    tree: treeData.sha,
  };
  if (parentSha) commitBody.parents = [parentSha];

  const { data: commitData } = await ghApi(`/repos/${OWNER}/${REPO}/git/commits`, {
    method: "POST",
    body: JSON.stringify(commitBody),
  });
  console.log("Commit SHA:", commitData.sha);

  // Update or create ref
  if (parentSha) {
    console.log("Updating main branch...");
    await ghApi(`/repos/${OWNER}/${REPO}/git/refs/heads/main`, {
      method: "PATCH",
      body: JSON.stringify({ sha: commitData.sha, force: true }),
    });
  } else {
    console.log("Creating main branch...");
    await ghApi(`/repos/${OWNER}/${REPO}/git/refs`, {
      method: "POST",
      body: JSON.stringify({ ref: "refs/heads/main", sha: commitData.sha }),
    });
  }

  console.log(`\nDone! Repository: https://github.com/${OWNER}/${REPO}`);
}

function isTextFile(filePath, content) {
  const textExts = new Set([
    ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs",
    ".json", ".md", ".txt", ".html", ".css", ".svg",
    ".yaml", ".yml", ".toml", ".sh", ".env", ".gitignore",
    ".prettierrc", ".eslintrc", ".editorconfig", ".nvmrc",
  ]);
  const ext = path.extname(filePath).toLowerCase();
  if (textExts.has(ext)) return true;
  // Heuristic: check for null bytes
  for (let i = 0; i < Math.min(content.length, 512); i++) {
    if (content[i] === 0) return false;
  }
  return true;
}

main().catch(console.error);
