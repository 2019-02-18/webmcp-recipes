#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const recipesDir = path.join(rootDir, 'recipes');
const outputPath = path.join(rootDir, 'registry.json');

const ALLOWED_ACTIONS = new Set([
  'extractText',
  'extractAttribute',
  'extractTable',
  'extractList',
  'extractLinks',
  'click',
  'fill',
  'select',
  'waitFor',
  'scroll',
  'pressKey',
  'navigate',
  'pageInfo',
]);

function validateRecipe(recipe, filePath) {
  const errors = [];
  if (recipe.specVersion !== '1.0.0') errors.push('specVersion must be "1.0.0"');
  if (!recipe.id || typeof recipe.id !== 'string') errors.push('missing id');
  if (!recipe.name || typeof recipe.name !== 'string') errors.push('missing name');
  if (!recipe.version || !/^\d+\.\d+\.\d+$/.test(recipe.version)) errors.push('invalid semver version');
  if (!Array.isArray(recipe.match?.hosts) || recipe.match.hosts.length === 0) errors.push('match.hosts must be non-empty');
  if (!Array.isArray(recipe.tools) || recipe.tools.length === 0) errors.push('tools must be non-empty');

  for (const tool of recipe.tools ?? []) {
    if (!tool.name || !/^[a-z][a-z0-9_]*$/.test(tool.name)) {
      errors.push(`invalid tool name "${tool.name}"`);
    }
    if (!Array.isArray(tool.steps) || tool.steps.length === 0) {
      errors.push(`tool "${tool.name}" must have steps`);
    }
    for (const step of tool.steps ?? []) {
      if (!ALLOWED_ACTIONS.has(step.action)) {
        errors.push(`tool "${tool.name}" has disallowed action "${step.action}"`);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(`Validation failed for ${filePath}:\n  - ${errors.join('\n  - ')}`);
  }
}

const entries = fs.readdirSync(recipesDir, { withFileTypes: true }).filter((d) => d.isDirectory());
const recipes = [];

for (const entry of entries) {
  const recipePath = path.join(recipesDir, entry.name, 'recipe.json');
  if (!fs.existsSync(recipePath)) continue;
  const raw = fs.readFileSync(recipePath, 'utf8');
  const recipe = JSON.parse(raw);
  validateRecipe(recipe, recipePath);

  recipes.push({
    id: recipe.id,
    name: recipe.name,
    version: recipe.version,
    description: recipe.description,
    hosts: recipe.match.hosts,
    path: `recipes/${entry.name}/recipe.json`,
    tools: recipe.tools.map((t) => ({
      name: t.name,
      title: t.title ?? t.name,
      description: t.description,
      readOnly: t.annotations?.readOnlyHint ?? true,
    })),
  });
}

recipes.sort((a, b) => a.id.localeCompare(b.id));

const registry = {
  specVersion: '1.0.0',
  generatedAt: new Date().toISOString(),
  count: recipes.length,
  recipes,
};

fs.writeFileSync(outputPath, JSON.stringify(registry, null, 2) + '\n', 'utf8');
console.log(`Built registry.json with ${recipes.length} recipes.`);
