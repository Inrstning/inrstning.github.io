# Design rules

The site follows Apple's Human Interface Guidelines (HIG) and the Vercel Web Interface Guidelines. Tokens live at the top of `assets/css/site.css`. Check these rules before changing styles.

Sources (read 2026-12):
- Apple HIG — Materials, Color, Typography, Accessibility, Dark Mode, Motion: <https://developer.apple.com/design/human-interface-guidelines/>
- apple.com web tokens (type scale, colours, radii, elevation): <https://getdesign.md/apple/design-md>
- Vercel Web Interface Guidelines: <https://github.com/vercel-labs/web-interface-guidelines>

## Layers and materials
- **Liquid Glass is only for the functional layer**: the floating nav (`.glass`). HIG: "Don't use Liquid Glass in the content layer… use it sparingly." Don't put `.glass` or `backdrop-filter` on cards.
- **Content sits on solid surfaces** (`.surface`: white / `#1c1c1e`, hairline edge, no shadow at rest). Depth comes from the surface against the `#f5f5f7` / black background.
- Hover raises contrast: the edge gets darker and a soft layered shadow appears (Vercel: "interactions increase contrast").
- The homepage pairs the name and research focus with a static optical-glass image. Keep the image decorative and use the same asset in both languages.
- Scroll edge effect (`.scroll-edge`): content softens as it slides under the nav.
- We don't use SVG-displacement "refraction" glass: it only works in Chromium (not Safari or iOS) and is expensive.

## Colour
- One accent. Blue is only for interactive things: links, primary button, focus ring.
- Non-interactive labels (chips, badges, news tags) are neutral. Status is conveyed with text plus colour, never colour alone.
- Use solid text for headlines in both themes.
- Every text pair must reach ≥ 4.5:1 in light **and** dark mode (secondary grey is `#636366` light / `#a1a1a6` dark). Buttons use `#0071e3` in both modes, because white on `#0a84ff` is only 3.6:1.
- Links inside running text are underlined (WCAG 1.4.1).

## Type
- System font stack (SF Pro / PingFang SC). No web fonts.
- Body 17px / 1.47. Headlines weight 600, not 700. Avoid light weights.
- Tracking depends on size: −0.022em at 17px, −0.016em at 14–15px, about 0 at 13px and below; 0 for Chinese.
- Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`. Numbers use `tabular-nums`. Dates are in the text font, not monospace.

## Interaction & accessibility
- Touch targets ≥ 44px on coarse pointers; ≥ 24px everywhere.
- Respect Reduce Motion (reveal off, no hover lift), Reduce Transparency (opaque nav), Increase Contrast (darker text, stronger edges), and the dark-mode system setting. There is no in-site theme toggle (HIG: avoid app-specific appearance settings).
- Radii are concentric: inner radius = outer radius − padding (`--r-xl` 28, `--r-lg` 22, `--r-md` 14).
- Heading levels never skip. Card includes take `level=` (3 under an h2, 2 under a page h1).
- Names and paper titles carry `translate="no"`.

## Before pushing
Build locally, then run axe-core (WCAG 2.2 AA + best-practice) on every page in light/dark × desktop/mobile. The target is zero violations.
