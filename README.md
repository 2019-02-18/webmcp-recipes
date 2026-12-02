# WebMCP Recipes

[English](README.md) | [简体中文](README.zh-CN.md)

**Community-driven declarative adapters that turn any website into standard W3C WebMCP (`navigator.modelContext` / `document.modelContext`) tools — with zero remotely hosted executable code.**

Built as the official open registry for [**WebMCP Pilot**](https://github.com/2019-02-18/WebMCP-Pilot) and compatible with [**WebMCP-DevTools**](https://github.com/2019-02-18/WebMCP-DevTools).

## Why Declarative Recipes?

- **MV3 Compliant & Safe**: Recipes are pure JSON (`spec/recipe.schema.json`), executed locally by a fixed, auditable DOM engine in the browser extension. No external JavaScript is ever downloaded or `eval`'d.
- **Zero Website Changes Required**: Expose structured AI tools on GitHub, Hacker News, Baidu, Wikipedia, or internal web apps immediately.
- **Human-in-the-Loop Safety**: Tools declare `annotations.readOnlyHint` and `destructiveHint` so mutating actions require explicit user confirmation before running.
- **Multi-Step Pipelines**: Chain `waitFor`, `click`, `fill`, `select`, `navigate`, `extractText`, `extractList`, `extractLinks`, `extractAttribute`, and `sleep` with template variables (`{{input.*}}`, `{{vars.*}}`).

## Repository Structure

```text
webmcp-recipes/
├── spec/
│   ├── recipe.schema.json   # JSON Schema for recipe validation
│   └── RECIPE_SPEC.md       # Declarative action & selector specification
├── recipes/
│   └── <domain>/
│       └── recipe.json      # Per-site WebMCP tool definitions
├── scripts/
│   └── build-registry.mjs   # Validates all recipes and generates registry.json
└── registry.json            # Auto-generated marketplace index
```

## Using with WebMCP Pilot

1. Install **WebMCP Pilot** in Chrome.
2. Open **Settings → WebMCP Market & Recipes**.
3. Click **Refresh Market** to sync `registry.json` from this repository (with automatic CDN fallback), or subscribe to any custom `registry.json` URL.
4. Enable the site recipes you need, or paste/generate your own JSON recipe in the Side Panel.

## Contributing a Recipe

1. Create `recipes/<domain>/recipe.json` following [spec/RECIPE_SPEC.md](spec/RECIPE_SPEC.md) and [spec/recipe.schema.json](spec/recipe.schema.json).
2. Validate locally and rebuild `registry.json`:
   ```bash
   node scripts/build-registry.mjs
   ```
3. Open a Pull Request!

## License

MIT
