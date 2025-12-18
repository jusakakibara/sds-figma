import { promises as fs } from 'node:fs';
import path from 'node:path';

const WORKSPACE_ROOT = process.cwd();
const STORIES_DIR = path.join(WORKSPACE_ROOT, 'src', 'stories');
const OUTPUT_PATH = path.join(WORKSPACE_ROOT, 'docs', 'components.md');

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const paths = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(dir, entry.name);
      if (entry.isDirectory()) return await walk(entryPath);
      return entryPath;
    }),
  );
  return paths.flat();
}

function uniq(values) {
  return [...new Set(values)];
}

function parseStoryFile({ filePath, contents }) {
  const titleMatch = contents.match(/\btitle\s*:\s*['"]([^'"]+)['"]/);
  const title = titleMatch?.[1] ?? '(sem title)';

  const allowedImportSources = new Set([
    'compositions',
    'data',
    'hooks',
    'icons',
    'images',
    'layout',
    'primitives',
    'providers',
    'utils',
  ]);

  const importRegex = /^import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];\s*$/gm;
  const imports = [];
  let importMatch;
  while ((importMatch = importRegex.exec(contents)) !== null) {
    const rawNames = importMatch[1]
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);
    const from = importMatch[2];
    imports.push({ from, names: rawNames });
  }

  const storyNameRegex = /\bname\s*:\s*['"]([^'"]+)['"]/g;
  const storyNames = [];
  let storyNameMatch;
  while ((storyNameMatch = storyNameRegex.exec(contents)) !== null) {
    storyNames.push(storyNameMatch[1]);
  }

  const category = title.split('/')[0] ?? 'Outros';

  const importLines = imports
    .filter(({ from }) => allowedImportSources.has(from))
    .map(({ from, names }) => {
    const joined = names.join(', ');
    return `import { ${joined} } from "${from}";`;
  });

  return {
    title,
    category,
    filePath,
    importLines,
    storyNames: uniq(storyNames),
  };
}

function byTitle(a, b) {
  return a.title.localeCompare(b.title, 'pt-BR');
}

function renderMarkdown(stories) {
  const generatedAt = new Date().toISOString();

  const header = `# Componentes (Storybook)\n\nEste arquivo é **gerado automaticamente** a partir das stories em \`src/stories\`.\n\n- **Gerar/atualizar**: \`npm run docs:components\`\n- **Rodar Storybook (exemplos interativos)**: \`npm run storybook\`\n\n## Convenção de importação\n\nEste repo usa aliases no TypeScript/Storybook (veja \`tsconfig.json\`), então os exemplos normalmente aparecem assim:\n\n\`import { Button } from \"primitives\";\`\n\nSe você estiver consumindo os componentes fora deste repo, use os caminhos equivalentes do seu build/bundler (ou configure aliases idênticos).\n\n## Índice\n\n`;

  const grouped = new Map();
  for (const story of stories) {
    if (!grouped.has(story.category)) grouped.set(story.category, []);
    grouped.get(story.category).push(story);
  }

  const categories = [...grouped.keys()].sort((a, b) => a.localeCompare(b, 'pt-BR'));

  const indexLines = categories
    .map((c) => `- [${c}](#${slugify(c)})`)
    .join('\n');

  const sections = categories
    .map((category) => {
      const items = grouped.get(category).sort(byTitle);
      const renderedItems = items
        .map((s) => {
          const relPath = path
            .relative(WORKSPACE_ROOT, s.filePath)
            .split(path.sep)
            .join('/');
          const importBlock = s.importLines.length
            ? `\n\n**Imports (como usado nas stories):**\n\n\`\`\`tsx\n${s.importLines.join('\n')}\n\`\`\`\n`
            : '';

          const examples = s.storyNames.length ? s.storyNames.join(', ') : '(sem variações nomeadas)';

          return `### ${s.title}\n\n- **Arquivo**: \`${relPath}\`\n- **Exemplos (stories)**: ${examples}${importBlock}`;
        })
        .join('\n\n');

      return `## ${category}\n\n${renderedItems}`;
    })
    .join('\n\n');

  const footer = `\n\n---\n\n_Gerado em: ${generatedAt}_\n`;

  return `${header}${indexLines}\n\n${sections}${footer}`;
}

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

async function main() {
  const allPaths = await walk(STORIES_DIR);
  const storyFiles = allPaths.filter(
    (p) => p.endsWith('.stories.tsx') || p.endsWith('.stories.ts') || p.endsWith('.stories.jsx') || p.endsWith('.stories.js'),
  );

  const parsed = [];
  for (const filePath of storyFiles) {
    const contents = await fs.readFile(filePath, 'utf8');
    parsed.push(parseStoryFile({ filePath, contents }));
  }

  parsed.sort(byTitle);

  const markdown = renderMarkdown(parsed);
  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, markdown, 'utf8');
}

await main();
