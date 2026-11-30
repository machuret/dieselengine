# Frontend styling

## Ownership

- [Tokens](../public/styles/tokens.css) defines the colour roles, typography, spacing, borders, radii, shadows, motion, stacking order and common layout dimensions.
- [SiteStyles](../src/components/SiteStyles.astro) loads the common styles and the optional homepage or article cover styles. Pages compose components and choose their layout through this entry point.
- [Foundation](../public/styles/foundation.css) holds resets and site defaults. [Content](../public/styles/content.css) holds shared layouts, prose and general patterns. [Editorial](../public/styles/editorial.css) contains the directory, comparison, guide and search features and loads with the article layout.
- Component-specific styles live in a scoped Astro `<style>` block. See [Masthead](../src/components/Masthead.astro), [BrandRail](../src/components/BrandRail.astro) and [LinkCard](../src/components/LinkCard.astro).
- Existing route styles stay inside their owning selector. [Home](../public/styles/home.css) uses `:where(.home-page)` to avoid extra specificity. The article cover, network page and sponsor pages use `.article-cover`, `.network-page` and `.sn-*` respectively. The supporters widget uses a stylesheet loaded inside its shadow root.

## Tokens and themes

Use lowercase kebab-case tokens with a category first. Prefer `--color-text`, `--radius-medium` and `--layer-masthead` when the role matters. Use existing scale values such as `--space-1rem` and `--type-size-0-9rem` for individual sizes. Existing fluid sizes retain their precise endpoints during migration. Add a token only when an existing one would change the intended appearance or meaning.

Use semantic colour tokens on surfaces that follow the theme. Fixed palette values are for illustrations, photographs, brand colours and controls on a fixed-colour background. Light is the public default. The token sheet owns the explicit dark override for use by a layout. Pages never set token values or select a theme independently.

Literal values for breakpoints, ratios, structural widths or grid tracks can stay with the layout. These describe how it works. CSS keywords such as `auto`, `inherit`, `transparent` and `currentColor`, and unitless zero remain available.

Use `--type-body`, `--type-article-title`, `--type-section-title`, `--type-subheading` and `--type-label` for their named roles. Use `--type-body-leading`, `--type-title-leading` and `--type-heading-leading` for reading, display and subheadings respectively. Apply these to existing prose before assigning a new size. The homepage loads Playfair for its headline accent. Other routes load the variable body font and use system Georgia for editorial headings.

### Colour roles

Use navy and steel blue for the site frame and fixed technical graphics. Mint marks the primary action and highlights technical graphics. Use blue for underlined reading links and sky for secondary actions or focus on fixed dark panels. Reserve orange for stop instructions and emergency guidance. Pair urgency colours with text labels.

A navy panel uses fixed on-navy ink and a sky focus ring regardless of the reading theme. A reading panel uses themed text, link and focus tokens. Use the control border for input boundaries and the lighter border for decorative separators. Keep photo overlays and shadow colours in the shared token sheet.

For a new colour, record its role and check the foreground against its actual surface in each applicable theme. Regular text must meet 4.5:1. Essential control boundaries and focus indicators must meet 3:1 against adjacent surfaces.

## Adding a component or page

Use `LinkCard` for editorial, supplier and pathway links. Where a new component needs its own styles, scope the selectors and use existing tokens.

```astro
<a class="reference-link" href={href}><slot /></a>

<style>
  .reference-link {
    display: block;
    padding: var(--space-1rem);
    border: var(--border-1px) solid var(--color-border);
    border-radius: var(--radius-medium);
    background: var(--color-surface);
    color: var(--color-link);
  }
</style>
```

Keep class names specific to the component. Express variants with an explicit modifier or data attribute. Use semantic HTML for interactive states and check keyboard focus and reduced motion. Avoid selectors that reach into unrelated components.

## Checks and exceptions

- `npm run check:styles` checks source styles, tokens and authored markup. It blocks unknown or circular token references, duplicate token names, inline fallbacks, protected literals, inline styles, CSS injection and selectors that escape an existing route scope.
- `npm run test:styles` exercises token references, value detection, shared contrast pairs and diagnostic caption styling. `npm run build` runs the source check, then scans the generated HTML for inline style attributes before the existing content and SEO checks.
- `!important` is reserved for print and reduced-motion overrides. Inline styles and page-level embedded styles are prohibited. The only runtime style exception is the supporters widget’s measured `--motion-sponsor-duration`. Its default is in the token sheet.

Before moving a shared selector, check the homepage, a fault article, the brand directory, a provider and the relevant special-purpose route at desktop and phone widths.
