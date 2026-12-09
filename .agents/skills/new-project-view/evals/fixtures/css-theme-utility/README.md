# optical-glass-css

![bundle](https://img.shields.io/bundlephobia/minzip/optical-glass-css)

Lightweight CSS utility preset for calibrated frosted surfaces, specular 1px borders, and `@media (prefers-reduced-transparency: reduce)` fallbacks.

## Elevation Tiers
- `frame`: subtle base container surface (`blur: 8px`, `saturate: 110%`)
- `chrome`: sticky headers and navigation bars (`blur: 14px`, `saturate: 125%`)
- `panel`: floating cards and inspector surfaces (`blur: 20px`, `saturate: 140%`)
- `dialog`: modal overlays and command palettes (`blur: 28px`, `saturate: 155%`)

## Features
- Calibrated `backdrop-filter` blur & saturation tokens per tier
- Optional 1px top specular highlight border
- Automatic opaque surface fallback under `@media (prefers-reduced-transparency: reduce)`
- Direct Tailwind v4 `@theme` and plain CSS custom property exports
