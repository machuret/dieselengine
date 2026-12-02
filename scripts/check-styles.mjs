import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import { parse as parseHtml } from 'parse5';
import { hasFallback, literals, valueReferences } from './style-policy.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const tokenFile = 'public/styles/tokens.css';
const widgetFile = 'public/network-supporters.local.js';
const runtimeToken = '--motion-sponsor-duration';
const tokenName = /^--(?:color|palette|gradient|font|type|space|border|radius|shadow|motion|layer|layout)-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const runtimeStyle = /viewport\.style\.setProperty\("--motion-sponsor-duration", `\$\{Math\.max\(20, list\.scrollWidth \/ 25\)\}s`\)/;
const htmlInlineStyle = /\sstyle\s*=(?=\s*["'{]|\s*[^\s>])/gi;
const runtimeStyles = /\.\s*style\s*(?:\.|\[|=)|\bsetAttribute\s*\(\s*['"]style['"]|\b(?:createElement|element)\s*\(\s*['"]style['"]|\binsertRule\s*\(|\bnew\s+CSSStyleSheet\s*\(/g;
const failures = [];

function files(dir) {
  return readdirSync(resolve(root, dir), { withFileTypes: true }).flatMap((item) => {
    const path = `${dir}/${item.name}`;
    return item.isDirectory() ? files(path) : [path];
  });
}

const read = (file) => readFileSync(resolve(root, file), 'utf8');
const fail = (file, line, message) => failures.push(`${file}:${line}: ${message}`);

function checkBuilt() {
  if (!existsSync(resolve(root, 'dist'))) throw new Error('Build the Astro site before running the rendered HTML check.');
  const pages = files('dist').filter((file) => file.endsWith('.html'));
  for (const file of pages) {
    const document = parseHtml(read(file), { sourceCodeLocationInfo: true });
    const pending = [document];
    while (pending.length) {
      const node = pending.pop();
      if (node.attrs?.some(({ name }) => name === 'style')) {
        fail(file, node.sourceCodeLocation?.attrs?.style?.startLine ?? 1, 'inline style attribute in generated HTML');
      }
      pending.push(...(node.childNodes ?? []), ...(node.content?.childNodes ?? []));
    }
  }
  return `${pages.length} generated pages`;
}

function checkSource() {
  const sourceFiles = ['public', 'src', 'content'].flatMap(files);
  const styles = [];
  for (const file of sourceFiles) {
    if (file.endsWith('.css')) styles.push({ file, css: read(file), offset: 0 });
    if (!/\.(?:astro|[cm]?[jt]sx?|html|mdx?)$/.test(file)) continue;
    const source = read(file);
    for (const match of source.matchAll(htmlInlineStyle)) {
      const line = source.slice(0, match.index).split('\n').length;
      fail(file, line, 'inline style attribute. Use a scoped class.');
    }
    const script = file === widgetFile ? source.replace(runtimeStyle, '') : source;
    for (const match of script.matchAll(runtimeStyles)) {
      fail(file, script.slice(0, match.index).split('\n').length, 'runtime CSS injection. Use a scoped class or the documented widget exception.');
    }
    for (const match of source.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style\s*>/gi)) {
      const offset = source.slice(0, match.index).split('\n').length - 1;
      if (!file.startsWith('src/components/') || /\bis:global\b/.test(match[1])) {
        fail(file, offset + 1, 'embedded CSS is reserved for scoped Astro components');
      }
      styles.push({ file, css: match[2], offset });
    }
  }
  const parsed = styles.flatMap(({ file, css, offset }) => {
    try {
      return [{ file, offset, ast: postcss.parse(css, { from: resolve(root, file) }) }];
    } catch (error) {
      fail(file, offset + (error.line ?? 1), error.reason ?? error.message);
      return [];
    }
  });
  const tokens = new Map();
  const theme = new Set();
  for (const { file, ast, offset } of parsed) {
    ast.walkDecls(/^--/, (declaration) => {
      const line = offset + declaration.source.start.line;
      const owner = declaration.parent.selector;
      if (file !== tokenFile || ![':root', ':root[data-theme="dark"]'].includes(owner)) {
        fail(file, line, `${declaration.prop} must be declared in ${tokenFile}`);
        return;
      }
      if (!tokenName.test(declaration.prop)) fail(file, line, `invalid token name ${declaration.prop}`);
      if (owner === ':root') {
        if (tokens.has(declaration.prop)) fail(file, line, `duplicate token ${declaration.prop}`);
        tokens.set(declaration.prop, declaration.value);
      } else {
        if (theme.has(declaration.prop)) fail(file, line, `duplicate theme override ${declaration.prop}`);
        theme.add(declaration.prop);
      }
    });
  }
  for (const name of theme) if (!tokens.has(name)) fail(tokenFile, 1, `theme token ${name} has no light value`);
  if (!tokens.has(runtimeToken)) fail(tokenFile, 1, `the sponsor animation requires a default ${runtimeToken}`);

  const resolved = new Set();
  function checkDependencies(name, ancestors) {
    if (ancestors.has(name)) {
      fail(tokenFile, 1, `circular token reference: ${[...ancestors, name].join(' → ')}`);
      return;
    }
    if (resolved.has(name) || !tokens.has(name)) return;
    ancestors.add(name);
    for (const dependency of valueReferences(tokens.get(name))) checkDependencies(dependency, ancestors);
    ancestors.delete(name);
    resolved.add(name);
  }
  for (const name of tokens.keys()) checkDependencies(name, new Set());

  const routeScopes = {
    'public/styles/home.css': ':where(.home-page) ',
    'public/sponsor-pages.css': '.sn-',
    'src/styles/network.css': '.network-page',
  };
  for (const { file, ast, offset } of parsed) {
    ast.walkAtRules('import', (rule) => {
      if (file === 'src/styles/ui.css' && rule.params === '"tailwindcss/utilities.css" source(none)') return;
      const match = rule.params.match(/^url\(["'](\/styles\/[a-z-]+\.css)["']\)$/);
      if (file !== 'public/styles.css' || !match || !existsSync(resolve(root, 'public' + match[1]))) {
        fail(file, offset + rule.source.start.line, 'CSS imports must point to an existing local stylesheet from the shared entry point');
      }
    });
    ast.walkRules((rule) => {
      const scopes = file === 'public/styles/article.css' ? ['.article-cover', '.prose'] : [routeScopes[file]].filter(Boolean);
      if (scopes.length && rule.selectors.some((selector) => !scopes.some((scope) => selector.startsWith(scope)))) {
        fail(file, offset + rule.source.start.line, `selector must stay within ${scopes.join(' or ').trim()}`);
      }
    });
    ast.walkDecls((declaration) => {
      const { prop, value } = declaration;
      const line = offset + declaration.source.start.line;
      try {
        for (const name of valueReferences(value)) {
          if (!tokens.has(name)) fail(file, line, `undefined token ${name}`);
        }
        if (hasFallback(value)) fail(file, line, 'define fallback values in tokens.css, rather than in var()');
        if (file === tokenFile) return;
        // Font-face descriptors declare the file's family and weight range before custom properties resolve.
        const fontFaceDescriptor = ['font-family', 'font-weight'].includes(prop)
          && declaration.parent.type === 'atrule' && declaration.parent.name === 'font-face';
        for (const literal of fontFaceDescriptor ? [] : literals(prop, value)) {
          fail(file, line, `${prop}: ${literal.value} must use a ${literal.kind} token`);
        }
        if (/^(?:box-shadow|text-shadow)$/.test(prop) && !/^(?:none|inherit|initial|unset|revert|var\(--shadow-)/.test(value)) {
          fail(file, line, `${prop} must use a shadow token`);
        }
        if (declaration.important && !['print', '(prefers-reduced-motion: reduce)'].includes(declaration.parent.parent?.params)) {
          fail(file, line, '!important is reserved for print and reduced-motion overrides');
        }
      } catch (error) {
        fail(file, line, `cannot parse ${prop}: ${error.message}`);
      }
    });
  }
  return `${styles.length} stylesheets, ${tokens.size} tokens`;
}

const result = process.argv.includes('--built') ? checkBuilt() : checkSource();
if (failures.length) {
  for (const failure of failures) console.error(failure);
  process.exitCode = 1;
} else {
  console.log(`Styles verified (${result}).`);
}
