const fs = require('fs');
const path = require('path');

// Figma Variables 形式でトークンをエクスポート
function exportFigmaVariables() {
  console.log('🎨 Exporting Design Tokens for Figma Variables...');

  // Figma Variables JSON structure
  const figmaVariables = {
    "version": "1.0",
    "collections": [
      {
        "id": "foundation",
        "name": "Foundation",
        "description": "Foundation design tokens including colors, typography, and spacing",
        "modes": [
          {
            "id": "light",
            "name": "Light",
            "variables": {}
          },
          {
            "id": "dark", 
            "name": "Dark",
            "variables": {}
          }
        ]
      }
    ]
  };

  // Load and transform tokens
  const referenceTokens = loadTokens([
    'tokens/reference/color.json',
    'tokens/reference/spacing.json',
    'tokens/reference/typography.json',
    'tokens/reference/border.json'
  ]);

  const lightTokens = loadTokens([
    'tokens/system/color.default.json',
    'tokens/system/component.json'
  ]);

  const darkTokens = loadTokens([
    'tokens/system/color.dark.json',
    'tokens/system/component.json'
  ]);

  // Transform tokens to Figma Variables format
  const lightVariables = transformToFigmaFormat(deepMergeTokens(referenceTokens, lightTokens));
  const darkVariables = transformToFigmaFormat(deepMergeTokens(referenceTokens, darkTokens));

  figmaVariables.collections[0].modes[0].variables = lightVariables;
  figmaVariables.collections[0].modes[1].variables = darkVariables;

  // Ensure exports directory exists
  if (!fs.existsSync('exports')) {
    fs.mkdirSync('exports');
  }

  // Write Figma Variables JSON
  fs.writeFileSync(
    'exports/figma-variables.json',
    JSON.stringify(figmaVariables, null, 2)
  );

  console.log('✅ Figma Variables exported to: exports/figma-variables.json');
  return figmaVariables;
}

function loadTokens(filePaths) {
  let tokens = {};
  
  filePaths.forEach(filePath => {
    const fullPath = path.resolve(filePath);
    if (fs.existsSync(fullPath)) {
      const fileContent = fs.readFileSync(fullPath, 'utf8');
      const data = JSON.parse(fileContent);
      tokens = { ...tokens, ...data };
    }
  });
  
  return tokens;
}

function deepMergeTokens(target, source) {
  const result = JSON.parse(JSON.stringify(target)); // Deep clone target
  
  function merge(targetObj, sourceObj) {
    for (const [key, value] of Object.entries(sourceObj)) {
      if (value && typeof value === 'object' && value.value === undefined) {
        // This is a group/category, merge recursively
        if (!targetObj[key]) {
          targetObj[key] = {};
        }
        merge(targetObj[key], value);
      } else {
        // This is a token or primitive value, overwrite
        targetObj[key] = value;
      }
    }
  }
  
  merge(result, source);
  return result;
}

function resolveReferences(tokens) {
  const resolved = JSON.parse(JSON.stringify(tokens)); // Deep clone
  
  function resolveValue(value, originalTokens) {
    if (typeof value === 'string' && value.startsWith('{') && value.endsWith('}')) {
      // This is a reference like {color.reference.blue.600}
      const path = value.slice(1, -1); // Remove { and }
      const pathParts = path.split('.');
      
      let current = originalTokens;
      for (const part of pathParts) {
        if (current && current[part]) {
          current = current[part];
        } else {
          console.warn(`Could not resolve reference: ${value}`);
          return value; // Return original if can't resolve
        }
      }
      
      if (current && current.value !== undefined) {
        // Recursively resolve in case the referenced value is also a reference
        return resolveValue(current.value, originalTokens);
      }
      
      return current;
    }
    
    return value;
  }
  
  function processTokens(obj, originalTokens) {
    for (const [key, value] of Object.entries(obj)) {
      if (value && typeof value === 'object' && value.value !== undefined) {
        // This is a token, resolve its value
        value.value = resolveValue(value.value, originalTokens);
      } else if (value && typeof value === 'object') {
        // This is a group, recurse
        processTokens(value, originalTokens);
      }
    }
  }
  
  processTokens(resolved, tokens);
  return resolved;
}

function transformToFigmaFormat(tokens) {
  const figmaVars = {};
  
  // First, resolve all references
  const resolvedTokens = resolveReferences(tokens);
  
  function processTokens(obj, prefix = '') {
    for (const [key, value] of Object.entries(obj)) {
      const newKey = prefix ? `${prefix}/${key}` : key;
      
      if (value && typeof value === 'object' && value.value !== undefined) {
        // This is a token
        const figmaValue = convertToFigmaValue(value);
        if (figmaValue) {
          figmaVars[newKey] = figmaValue;
        }
      } else if (value && typeof value === 'object') {
        // This is a group, recurse
        processTokens(value, newKey);
      }
    }
  }
  
  processTokens(resolvedTokens);
  return figmaVars;
}

function convertToFigmaValue(token) {
  const { value, type } = token;
  
  switch (type) {
    case 'color':
      return {
        type: 'COLOR',
        value: hexToRgba(value)
      };
    
    case 'spacing':
    case 'borderRadius':
    case 'borderWidth':
    case 'fontSize':
      return {
        type: 'FLOAT',
        value: parseFloat(value) || 0
      };
    
    case 'fontWeight':
      return {
        type: 'FLOAT',
        value: parseInt(value) || 400
      };
    
    case 'fontFamily':
      return {
        type: 'STRING',
        value: Array.isArray(value) ? value.join(', ') : value
      };
    
    case 'lineHeight':
      return {
        type: 'FLOAT',
        value: parseFloat(value) || 1.5
      };
    
    default:
      return {
        type: 'STRING',
        value: String(value)
      };
  }
}

function hexToRgba(hex) {
  // Handle rgba values
  if (hex.startsWith('rgba')) {
    const values = hex.match(/rgba?\(([^)]+)\)/)[1].split(',').map(v => parseFloat(v.trim()));
    return {
      r: values[0] / 255,
      g: values[1] / 255,
      b: values[2] / 255,
      a: values[3] || 1
    };
  }
  
  // Handle hex values
  if (hex.startsWith('#')) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16) / 255,
      g: parseInt(result[2], 16) / 255,
      b: parseInt(result[3], 16) / 255,
      a: 1
    } : { r: 0, g: 0, b: 0, a: 1 };
  }
  
  return { r: 0, g: 0, b: 0, a: 1 };
}

// Export for tokens.studio format (popular Figma plugin)
function exportTokensStudioFormat() {
  console.log('🔗 Exporting for Tokens Studio (Figma Plugin)...');
  
  const tokensStudioFormat = {
    "global": {},
    "light": {},
    "dark": {}
  };

  // Load tokens
  const referenceTokens = loadTokens([
    'tokens/reference/color.json',
    'tokens/reference/spacing.json', 
    'tokens/reference/typography.json',
    'tokens/reference/border.json'
  ]);

  const lightTokens = loadTokens([
    'tokens/system/color.default.json',
    'tokens/system/component.json'
  ]);

  const darkTokens = loadTokens([
    'tokens/system/color.dark.json',
    'tokens/system/component.json'
  ]);

  // Transform to Tokens Studio format (resolve references first)
  tokensStudioFormat.global = flattenTokensForStudio(resolveReferences(referenceTokens));
  tokensStudioFormat.light = flattenTokensForStudio(resolveReferences(deepMergeTokens(referenceTokens, lightTokens)));
  tokensStudioFormat.dark = flattenTokensForStudio(resolveReferences(deepMergeTokens(referenceTokens, darkTokens)));

  // Write Tokens Studio JSON
  fs.writeFileSync(
    'exports/tokens-studio.json',
    JSON.stringify(tokensStudioFormat, null, 2)
  );

  console.log('✅ Tokens Studio format exported to: exports/tokens-studio.json');
  return tokensStudioFormat;
}

function flattenTokensForStudio(tokens) {
  const flattened = {};
  
  function processTokens(obj, prefix = '') {
    for (const [key, value] of Object.entries(obj)) {
      if (value && typeof value === 'object' && value.value !== undefined) {
        // This is a token - use the path as key
        const tokenPath = prefix ? `${prefix}.${key}` : key;
        flattened[tokenPath] = {
          value: value.value,
          type: value.type
        };
      } else if (value && typeof value === 'object') {
        // This is a group, recurse
        const newPrefix = prefix ? `${prefix}.${key}` : key;
        Object.assign(flattened, processTokens(value, newPrefix));
      }
    }
    return flattened;
  }
  
  return processTokens(tokens);
}

// Run exports
if (require.main === module) {
  exportFigmaVariables();
  exportTokensStudioFormat();
}

module.exports = {
  exportFigmaVariables,
  exportTokensStudioFormat
};