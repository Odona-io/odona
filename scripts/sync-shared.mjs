#!/usr/bin/env node
/**
 * Keeps every skill's copy of the shared files in step with shared/, and
 * checks the skills.
 *
 *   node scripts/sync-shared.mjs           write the copies
 *   node scripts/sync-shared.mjs --check   change nothing; exit 1 when a copy
 *                                          is stale or a check fails (for CI)
 *
 * Why copies: a plugin installs straight from git, with no build step, and a
 * skill that reads files outside its own folder loads unreliably outside
 * Claude Code. So each skill carries its own copy of the shared text,
 * generated from ONE source and committed next to it.
 *
 * Per agent (plugins/odona/agents/<name>.md, Claude Code only): the same
 * shared blocks, the tool-name check, and `name` = the file name.
 *
 * Per skill (plugins/odona/skills/<name>/):
 *   - SKILL.md: everything between `<!-- shared:NAME -->` and
 *     `<!-- /shared:NAME -->` is replaced with shared/NAME.md.
 *   - references/odona-tools.md: a copy of shared/tools.md (the tool
 *     contract), which the skill reads only when it needs a tool's details.
 *
 * Checks:
 *   - frontmatter holds only the keys every Claude surface accepts (claude.ai
 *     uploads refuse others); `name` is the folder name, lowercase-hyphen,
 *     at most 64 characters, without "claude" or "anthropic"; `description`
 *     is 1–1,024 characters with no < or >.
 *   - every `odona:<tool>` named in a skill or in shared/ is a tool in the
 *     contract (a `### \`<tool>\`` or `#### \`<tool>\`` heading in shared/tools.md) — so a renamed
 *     or removed tool shows up as a list of the skills to fix. A skill's
 *     command, `/odona:<skill>`, is not a tool and is not checked.
 *   - SKILL.md stays under 500 lines (a warning).
 *
 * Node built-ins only; no install step.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHARED_DIR = path.join(ROOT, "shared");
const SKILLS_DIR = path.join(ROOT, "plugins", "odona", "skills");
const AGENTS_DIR = path.join(ROOT, "plugins", "odona", "agents");

/** shared/<CONTRACT>.md is the tool contract the `odona:<tool>` check reads. */
const CONTRACT = "tools";
/** shared file → the file every skill gets in its references/ folder. */
const REFERENCE_COPIES = { tools: "odona-tools.md" };
/** Prefix of generated reference files: one with no source left is stale. */
const REFERENCE_PREFIX = "odona-";

/** The frontmatter keys every surface accepts (claude.ai uploads refuse the rest). */
const PORTABLE_KEYS = new Set([
  "name",
  "description",
  "license",
  "compatibility",
  "metadata",
  "allowed-tools",
]);
const MAX_NAME_CHARS = 64; // Agent Skills limit on `name`
const MAX_DESCRIPTION_CHARS = 1024; // Agent Skills limit on `description`
const MAX_SKILL_LINES = 500; // best-practice ceiling for a SKILL.md body

const checkOnly = process.argv.includes("--check");
const errors = [];
const warnings = [];
const changed = [];

const rel = (file) => path.relative(ROOT, file);
const isDir = (p) => existsSync(p) && statSync(p).isDirectory();

/** Every shared/*.md, keyed by name without the extension. */
function readShared() {
  const shared = {};
  for (const file of readdirSync(SHARED_DIR).sort()) {
    if (file.endsWith(".md")) {
      shared[file.slice(0, -3)] = readFileSync(path.join(SHARED_DIR, file), "utf8").trim();
    }
  }
  return shared;
}

/** The tool names the contract defines: its `### \`<tool>\`` or `#### \`<tool>\`` headings. */
function contractTools(contract) {
  return new Set([...contract.matchAll(/^#{3,4} `([a-z][a-z0-9_]*)`/gm)].map((m) => m[1]));
}

/**
 * Tools whose heading says "(assumed": built into the skills ahead of the MCP
 * contract. Listed as a warning on every run, so they are confirmed against
 * the final contract and tested once live, never shipped on a guess.
 */
function assumedTools(contract) {
  return [...contract.matchAll(/^#{3,4} `([a-z][a-z0-9_]*)` \(assumed/gm)].map((m) => m[1]);
}

/**
 * Every `odona:<tool>` in `text` must be a contract tool. A slash in front
 * (`/odona:setup`) is a skill's command, not a tool, and is skipped.
 */
function checkToolNames(text, file, tools) {
  for (const m of text.matchAll(/(?<![\w/])odona:([a-z][a-z0-9_]*)/g)) {
    if (!tools.has(m[1])) {
      errors.push(`${rel(file)}: \`odona:${m[1]}\` is not a tool in shared/${CONTRACT}.md`);
    }
  }
}

/** Writes `want` to `file` (or, under --check, only records that it differs). */
function syncFile(file, want) {
  const have = existsSync(file) ? readFileSync(file, "utf8") : null;
  if (have === want) return;
  changed.push(rel(file));
  if (!checkOnly) {
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, want);
  }
}

/**
 * Reads the frontmatter's top-level keys. Enough YAML for skill headers:
 * `key: value`, indented continuation lines, `>` / `|` blocks, quoted values.
 */
function readFrontmatter(text, file) {
  if (!text.startsWith("---\n")) {
    errors.push(`${rel(file)}: must start with frontmatter between --- lines`);
    return null;
  }
  const end = text.indexOf("\n---", 4);
  if (end === -1) {
    errors.push(`${rel(file)}: frontmatter has no closing ---`);
    return null;
  }
  const fields = {};
  let key = null;
  for (const line of text.slice(4, end).split("\n")) {
    const m = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (m) {
      key = m[1];
      fields[key] = m[2];
    } else if (key && /^\s+\S/.test(line)) {
      fields[key] += ` ${line.trim()}`;
    } else if (line.trim()) {
      errors.push(`${rel(file)}: can't read frontmatter line "${line}"`);
    }
  }
  for (const [k, raw] of Object.entries(fields)) {
    let value = raw.trim().replace(/^[>|][-+]?\s*/, "");
    const quoted = /^(["']).*\1$/.test(value);
    if (quoted) value = value.slice(1, -1);
    fields[k] = value.trim();
  }
  return fields;
}

function checkFrontmatter(fields, folder, file) {
  for (const key of Object.keys(fields)) {
    if (!PORTABLE_KEYS.has(key)) {
      errors.push(
        `${rel(file)}: frontmatter key "${key}" is not accepted on every Claude surface ` +
          `(allowed: ${[...PORTABLE_KEYS].join(", ")})`,
      );
    }
  }
  const name = fields.name ?? "";
  if (name !== folder) errors.push(`${rel(file)}: name "${name}" must equal its folder "${folder}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
    errors.push(`${rel(file)}: name must be lowercase letters, digits and single hyphens`);
  }
  if (name.length > MAX_NAME_CHARS) errors.push(`${rel(file)}: name is over ${MAX_NAME_CHARS} characters`);
  if (/claude|anthropic/.test(name)) errors.push(`${rel(file)}: name may not contain "claude" or "anthropic"`);
  const description = fields.description ?? "";
  if (!description) errors.push(`${rel(file)}: description is missing`);
  if (description.length > MAX_DESCRIPTION_CHARS) {
    errors.push(
      `${rel(file)}: description is ${description.length} characters, over ${MAX_DESCRIPTION_CHARS}`,
    );
  }
  if (/[<>]/.test(description)) errors.push(`${rel(file)}: description may not contain < or >`);
}

/** Replaces each `<!-- shared:NAME -->` … `<!-- /shared:NAME -->` body with shared/NAME.md. */
function fillSharedBlocks(text, file, shared) {
  const opening = /<!-- shared:([a-z0-9-]+) -->/g;
  let out = "";
  let from = 0;
  let m;
  while ((m = opening.exec(text))) {
    const name = m[1];
    const closing = `<!-- /shared:${name} -->`;
    const closeAt = text.indexOf(closing, m.index + m[0].length);
    if (closeAt === -1) {
      errors.push(`${rel(file)}: <!-- shared:${name} --> has no ${closing}`);
      return text;
    }
    if (!(name in shared)) {
      errors.push(`${rel(file)}: <!-- shared:${name} --> has no shared/${name}.md`);
      return text;
    }
    out += `${text.slice(from, m.index)}${m[0]}\n${shared[name]}\n${closing}`;
    from = closeAt + closing.length;
    opening.lastIndex = from;
  }
  return out + text.slice(from);
}

/** Every .md file under `dir`, recursively. */
function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return markdownFiles(full);
    return entry.name.endsWith(".md") ? [full] : [];
  });
}

function syncSkill(folder, shared, tools) {
  const dir = path.join(SKILLS_DIR, folder);
  const skillFile = path.join(dir, "SKILL.md");
  if (!existsSync(skillFile)) {
    errors.push(`${rel(dir)}: a skill folder needs a SKILL.md`);
    return;
  }

  const text = readFileSync(skillFile, "utf8");
  const fields = readFrontmatter(text, skillFile);
  if (fields) checkFrontmatter(fields, folder, skillFile);
  const filled = fillSharedBlocks(text, skillFile, shared);
  syncFile(skillFile, filled);
  if (filled.split("\n").length > MAX_SKILL_LINES) {
    warnings.push(`${rel(skillFile)}: over ${MAX_SKILL_LINES} lines; move detail into references/`);
  }

  const referencesDir = path.join(dir, "references");
  for (const [name, copyName] of Object.entries(REFERENCE_COPIES)) {
    const note =
      `<!-- Copied from shared/${name}.md by scripts/sync-shared.mjs. ` +
      `Edit that file, then run the script. -->`;
    syncFile(path.join(referencesDir, copyName), `${note}\n\n${shared[name]}\n`);
  }
  if (isDir(referencesDir)) {
    const expected = new Set(Object.values(REFERENCE_COPIES));
    for (const file of readdirSync(referencesDir)) {
      if (file.startsWith(REFERENCE_PREFIX) && !expected.has(file)) {
        errors.push(`${rel(path.join(referencesDir, file))}: a copy with no shared source; delete it`);
      }
    }
  }

  // The skill's own text, as it will be after this run (copies were checked once, in shared/).
  checkToolNames(filled, skillFile, tools);
  for (const file of isDir(referencesDir) ? markdownFiles(referencesDir) : []) {
    if (!path.basename(file).startsWith(REFERENCE_PREFIX)) {
      checkToolNames(readFileSync(file, "utf8"), file, tools);
    }
  }
}

/**
 * A plugin agent (Claude Code only, so no portable-key check): its name is
 * its file name, it has a description, and it gets the shared blocks.
 */
function syncAgent(file, shared, tools) {
  const text = readFileSync(file, "utf8");
  const fields = readFrontmatter(text, file);
  const stem = path.basename(file, ".md");
  if (fields) {
    if (fields.name !== stem) {
      errors.push(`${rel(file)}: name "${fields.name ?? ""}" must equal its file name "${stem}"`);
    }
    if (!fields.description) errors.push(`${rel(file)}: description is missing`);
  }
  const filled = fillSharedBlocks(text, file, shared);
  syncFile(file, filled);
  checkToolNames(filled, file, tools);
}

function main() {
  const shared = readShared();
  if (!(CONTRACT in shared)) {
    console.error(`✗ shared/${CONTRACT}.md is missing: it is the tool contract`);
    process.exit(1);
  }
  for (const name of Object.keys(REFERENCE_COPIES)) {
    if (!(name in shared)) errors.push(`REFERENCE_COPIES names shared/${name}.md, which is missing`);
  }
  const tools = contractTools(shared[CONTRACT]);
  if (tools.size === 0) errors.push(`shared/${CONTRACT}.md defines no tools (### \`<tool>\` headings)`);
  const assumed = assumedTools(shared[CONTRACT]);
  if (assumed.length > 0) {
    warnings.push(
      `${assumed.length} tool(s) are ASSUMED, not in the MCP contract yet: ${assumed.join(", ")}. ` +
        `Confirm them against the final contract and test them only once they are live.`,
    );
  }
  for (const [name, text] of Object.entries(shared)) {
    checkToolNames(text, path.join(SHARED_DIR, `${name}.md`), tools);
  }

  const skills = isDir(SKILLS_DIR)
    ? readdirSync(SKILLS_DIR, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
        .map((entry) => entry.name)
        .sort()
    : [];
  for (const folder of skills) syncSkill(folder, shared, tools);
  const agents = isDir(AGENTS_DIR)
    ? readdirSync(AGENTS_DIR).filter((file) => file.endsWith(".md")).sort()
    : [];
  for (const file of agents) syncAgent(path.join(AGENTS_DIR, file), shared, tools);

  for (const warning of warnings) console.warn(`! ${warning}`);
  for (const error of errors) console.error(`✗ ${error}`);
  if (changed.length) {
    const verb = checkOnly ? "Out of date (run node scripts/sync-shared.mjs)" : "Updated";
    const log = checkOnly ? console.error : console.log;
    log(`${checkOnly ? "✗" : "✓"} ${verb}:\n  ${changed.join("\n  ")}`);
  }
  console.log(
    `${skills.length} skill(s), ${agents.length} agent(s), ${tools.size} tool(s) in the contract, ` +
      `${errors.length} error(s), ${warnings.length} warning(s).`,
  );
  process.exit(errors.length > 0 || (checkOnly && changed.length > 0) ? 1 : 0);
}

main();
