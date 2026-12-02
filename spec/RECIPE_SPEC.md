# WebMCP Recipe Specification (v1.0.0)

**WebMCP Recipes** is an open, declarative specification for adapting existing websites into standard [W3C WebMCP](https://webmachinelearning.github.io/webmcp/) tools (`document.modelContext` / `navigator.modelContext`) without requiring websites to modify their source code and without executing remotely hosted JavaScript.

## Design Principles

1. **Zero Remote Code Execution (MV3 Safe)**: Recipes are pure JSON documents. No `eval`, no `new Function`, and no dynamically fetched `<script>` tags. All execution happens through a fixed, auditable set of declarative DOM primitives inside the extension runtime.
2. **Human-in-the-Loop Safety**: Every tool declares MCP-compatible `annotations` (`readOnlyHint`, `destructiveHint`, `idempotentHint`, `requiresConfirmation`). Write or mutating actions prompt the user before execution.
3. **100% Client-Side & Session-Native**: Tools run inside the user's active browser tab, reusing existing authenticated sessions without API keys or external proxy servers.
4. **Drop-In Compatibility**: Registered tools conform to the WebMCP `registerTool()` contract and are immediately discoverable by **WebMCP DevTools**, Chrome's native WebMCP Inspector, and MCP bridges (Cursor, Claude Desktop).

---

## Recipe Structure

```json
{
  "$schema": "../../spec/recipe.schema.json",
  "specVersion": "1.0.0",
  "id": "example.com",
  "name": "Example Site",
  "version": "1.0.0",
  "description": "Exposes search and reading tools for Example Site.",
  "match": {
    "hosts": ["example.com", "*.example.com"]
  },
  "tools": [
    {
      "name": "get_page_summary",
      "title": "Get Page Summary",
      "description": "Extracts the main heading and body text from the current page.",
      "annotations": {
        "readOnlyHint": true,
        "destructiveHint": false,
        "idempotentHint": true
      },
      "inputSchema": {
        "type": "object",
        "properties": {}
      },
      "steps": [
        { "action": "extractText", "selector": "h1", "saveAs": "title" },
        { "action": "extractText", "selector": "main", "saveAs": "content" }
      ],
      "output": {
        "title": "{{vars.title}}",
        "content": "{{vars.content}}"
      }
    }
  ]
}
```

## Supported Action Primitives

| Action | Description | Key Parameters |
| :--- | :--- | :--- |
| `pageInfo` | Returns current `{ url, title, origin, pathname }`. | `saveAs` |
| `extractText` | Reads `innerText` from matching element(s). | `selector`, `multiple`, `limit`, `optional`, `saveAs` |
| `extractAttribute` | Reads a DOM attribute (`href`, `src`, `value`, etc.). | `selector`, `attribute`, `multiple`, `limit`, `saveAs` |
| `extractTable` | Parses an HTML `<table>` into an array of row objects. | `selector`, `limit`, `saveAs` |
| `extractList` | Iterates matching container elements and extracts structured `fields`. | `selector`, `fields`, `limit`, `saveAs` |
| `extractLinks` | Extracts `{ text, href }` from matching `<a>` elements. | `selector`, `limit`, `saveAs` |
| `click` | Clicks the target element. | `selector`, `optional` |
| `fill` | Sets input/textarea value and dispatches `input` & `change` events. | `selector`, `value` |
| `select` | Selects an `<option>` by value in a `<select>` element. | `selector`, `value` |
| `pressKey` | Dispatches `keydown`/`keyup` (e.g. `Enter`, `Escape`). | `selector`, `key` |
| `waitFor` | Waits for a selector to appear in the DOM. | `selector`, `timeoutMs` |
| `scroll` | Scrolls window or target element into view. | `selector` or `value` (`"top"` \| `"bottom"`) |
| `navigate` | Navigates within the same origin (`location.assign`). | `url` |

## Template Interpolation

Use `{{args.<param>}}` to reference tool input arguments and `{{vars.<name>}}` to reference values saved by previous steps via `saveAs`.
