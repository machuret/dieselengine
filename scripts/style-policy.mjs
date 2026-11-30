import { generate, lexer, parse, walk } from 'css-tree';

const colors = /^(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color|device-cmyk)$/i;
const spaces = /^(?:margin|padding|gap|row-gap|column-gap|scroll-margin|scroll-padding)(?:-|$)/;
const times = /^(?:transition|animation)(?:-|$)/;

// Walk authored values, skipping portions covered by other checks or outside
// the site's design system, such as token references and image URLs.
export function literals(prop, value) {
  const ast = parse(value, { context: 'value', positions: true });
  const found = [];
  let onFontLineHeight = false;

  function add(kind, node) {
    const { start, end } = node.loc;
    found.push({ kind, start: start.offset, end: end.offset, value: value.slice(start.offset, end.offset) });
  }

  if (prop === 'font-family' && !/^(?:var\(|inherit$|initial$|unset$|revert)/i.test(value)) {
    return [{ kind: 'font-family', start: 0, end: value.length, value }];
  }

  walk(ast, {
    enter(node) {
      if (node.type === 'Function') {
        const name = node.name.toLowerCase();
        if (name === 'var' || name === 'url' || name === 'attr') return this.skip;
        if (colors.test(name)) {
          add('palette', node);
          return this.skip;
        }
        if (times.test(prop) && /^(?:cubic-bezier|steps|linear)$/.test(name)) {
          add('motion-easing', node);
          return this.skip;
        }
      }
      if (node.type === 'Hash' || (node.type === 'Identifier'
        && !/^(?:transparent|currentcolor)$/i.test(node.name)
        && lexer.matchType('named-color', node.name).matched)) {
        add('palette', node);
        return this.skip;
      }
      if (prop === 'font' && node.type === 'Operator' && node.value === '/') onFontLineHeight = true;
      if (node.type === 'Dimension' && Number(node.value) !== 0) {
        if (spaces.test(prop)) add('space', node);
        else if (/^border-.*radius$/.test(prop)) add('radius', node);
        else if (/^(?:border(?:-.+)?|outline)(?:-width)?$/.test(prop) || prop === 'outline-offset') add('border', node);
        else if (prop === 'letter-spacing') add('type-tracking', node);
        else if (prop === 'line-height' || (prop === 'font' && onFontLineHeight)) add('type-leading', node);
        else if (prop === 'font-size' || prop === 'font') add('type-size', node);
        else if (times.test(prop) && /^(?:s|ms)$/i.test(node.unit)) add('motion-time', node);
      }
      if (node.type === 'Percentage' && Number(node.value) !== 0 && spaces.test(prop)) add('space', node);
      if (node.type === 'Percentage' && Number(node.value) !== 0 && prop === 'font-size') add('type-size', node);
      if (node.type === 'Identifier' && prop === 'font-weight' && /^(?:bold|bolder|lighter)$/i.test(node.name)) add('type-weight', node);
      if (node.type === 'Number' && Number(node.value) !== 0) {
        if (prop === 'z-index') add('layer', node);
        else if (prop === 'line-height' || (prop === 'font' && onFontLineHeight)) add('type-leading', node);
        else if (prop === 'font-weight' || prop === 'font') add('type-weight', node);
      }
    },
  });
  return found;
}

export function valueReferences(value) {
  const references = [];
  walk(parse(value, { context: 'value', parseCustomProperty: true }), {
    visit: 'Function',
    enter(node) {
      if (node.name.toLowerCase() !== 'var') return;
      const name = node.children.first;
      if (name?.type === 'Identifier') references.push(name.name);
    },
  });
  return references;
}

export function hasFallback(value) {
  let fallback = false;
  walk(parse(value, { context: 'value' }), {
    visit: 'Function',
    enter(node) {
      if (node.name.toLowerCase() === 'var' && node.children.size > 1) fallback = true;
    },
  });
  return fallback;
}

export function canonicalValue(value) {
  return generate(parse(value, { context: 'value' }));
}
