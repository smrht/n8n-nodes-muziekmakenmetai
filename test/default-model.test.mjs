import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { MuziekMakenMetAi } = require('../dist/nodes/MuziekMakenMetAi/MuziekMakenMetAi.node.js');

const node = new MuziekMakenMetAi();
const additionalFields = node.description.properties.find((prop) => prop.name === 'additionalFields');
assert.ok(additionalFields && Array.isArray(additionalFields.options), 'additionalFields options should exist');

const modelField = additionalFields.options.find((opt) => opt.name === 'model');
assert.ok(modelField, 'model field should exist');
assert.equal(modelField.default, 'music-v2', 'default model in n8n node should be music-v2');

const values = modelField.options.map((opt) => opt.value);
assert.ok(values.includes('music-v1'), 'music-v1 should remain selectable');
assert.ok(values.includes('music-v1-pro'), 'music-v1-pro should remain selectable');
assert.ok(values.includes('music-v2'), 'music-v2 should be selectable');
console.log('PASS n8n default model is music-v2 and legacy v1 models remain selectable');
