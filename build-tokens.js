const StyleDictionary = require('style-dictionary');

// デザイントークンを手動でビルド（互換性向上のため）
const fs = require('fs');
const path = require('path');

/**
 * オブジェクトを深くマージする関数
 * ネストされたオブジェクト構造を保持しながらマージ
 * @param {Object} target - マージ先のオブジェクト
 * @param {Object} source - マージ元のオブジェクト
 * @returns {Object} マージされたオブジェクト
 */
function deepMerge(target, source) {
  const output = { ...target };

  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          // 新しいキーの場合はそのまま追加
          output[key] = source[key];
        } else {
          // 既存のキーの場合は再帰的にマージ
          output[key] = deepMerge(target[key], source[key]);
        }
      } else {
        // プリミティブ値の場合は上書き
        output[key] = source[key];
      }
    });
  }

  return output;
}

/**
 * オブジェクトかどうかを判定する関数
 * @param {*} item - 判定する値
 * @returns {boolean} オブジェクトの場合true
 */
function isObject(item) {
  return item && typeof item === 'object' && !Array.isArray(item);
}

/**
 * 複数のトークンファイルを読み込んでマージする関数
 * @param {string[]} filePaths - トークンファイルのパス配列
 * @returns {Object} マージされたトークンオブジェクト
 */
function loadTokens(filePaths) {
  let tokens = {};

  filePaths.forEach(filePath => {
    const fullPath = path.resolve(filePath);
    if (fs.existsSync(fullPath)) {
      const fileContent = fs.readFileSync(fullPath, 'utf8');
      const data = JSON.parse(fileContent);
      // deepMergeを使用してトークンを統合（参照トークンが上書きされないように）
      tokens = deepMerge(tokens, data);
    }
  });

  return tokens;
}

/**
 * ネストされたトークンオブジェクトをフラットなキー・バリューペアに変換
 * 例: { color: { reference: { blue: { 500: { value: "#3b82f6" } } } } }
 *  -> { "color-reference-blue-500": "#3b82f6" }
 * @param {Object} obj - トークンオブジェクト
 * @param {string} prefix - キーのプレフィックス（再帰用）
 * @returns {Object} フラット化されたトークンオブジェクト
 */
function flattenTokens(obj, prefix = '') {
  let result = {};

  for (const [key, value] of Object.entries(obj)) {
    const newKey = prefix ? `${prefix}-${key}` : key;

    if (value && typeof value === 'object' && value.value !== undefined) {
      // valueプロパティがある場合、これはトークンの終端
      result[newKey] = value.value;
    } else if (value && typeof value === 'object') {
      // オブジェクトの場合は再帰的にフラット化
      Object.assign(result, flattenTokens(value, newKey));
    }
  }

  return result;
}

/**
 * トークン参照を解決する関数
 * 例: "{color.reference.blue.500}" -> "#3b82f6"
 * @param {Object} tokens - フラット化されたトークンオブジェクト
 * @returns {Object} 参照が解決されたトークンオブジェクト
 */
function resolveReferences(tokens) {
  const resolved = { ...tokens };
  let changed = true;
  let maxIterations = 10; // 無限ループを防止
  let iterations = 0;

  // 参照がなくなるまで反復的に解決
  while (changed && iterations < maxIterations) {
    changed = false;
    iterations++;

    for (const [key, value] of Object.entries(resolved)) {
      // {で始まり}で終わる文字列は参照トークン
      if (typeof value === 'string' && value.startsWith('{') && value.endsWith('}')) {
        const ref = value.slice(1, -1); // {} を削除

        // 参照パスをキー名に変換
        // 例: color.reference.blue.500 -> color-reference-blue-500
        const refKey = ref.replace(/\./g, '-');

        // 参照先のトークンが存在し、それ自体が参照でない場合
        if (resolved[refKey] && !resolved[refKey].toString().startsWith('{')) {
          resolved[key] = resolved[refKey];
          changed = true;
        }
      }
    }
  }

  console.log(`Reference resolution completed in ${iterations} iterations`);

  return resolved;
}

/**
 * トークンからCSSを生成する関数
 * @param {Object} tokens - トークンオブジェクト
 * @param {string} theme - テーマ名（'default' または 'dark'）
 * @returns {string} CSS文字列
 */
function generateCSS(tokens, theme = 'default') {
  // テーマに応じたCSSセレクタを決定
  const selector = theme === 'default' ? ':root' : `[data-theme="${theme}"]`;

  // トークンをフラット化
  const flatTokens = flattenTokens(tokens);

  // トークン参照を解決
  const resolvedTokens = resolveReferences(flatTokens);

  // CSS変数を生成
  const cssVars = Object.entries(resolvedTokens)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join('\n');

  return `${selector} {\n${cssVars}\n}`;
}

// Ensure dist directory exists
if (!fs.existsSync('dist')) {
  fs.mkdirSync('dist');
}

console.log('Building design tokens...');

// Build default theme
console.log('🎨 Building default theme...');
const defaultTokens = loadTokens([
  'tokens/reference/color.json',
  'tokens/reference/spacing.json',
  'tokens/reference/typography.json',
  'tokens/reference/border.json',
  'tokens/system/color.default.json',
  'tokens/system/component.json'
]);

const defaultCSS = generateCSS(defaultTokens, 'default');
fs.writeFileSync('dist/tokens.css', defaultCSS);

// Build dark theme
console.log('🌙 Building dark theme...');
const darkTokens = loadTokens([
  'tokens/reference/color.json',
  'tokens/reference/spacing.json',
  'tokens/reference/typography.json',
  'tokens/reference/border.json',
  'tokens/system/color.dark.json',
  'tokens/system/component.json'
]);

const darkCSS = generateCSS(darkTokens, 'dark');
fs.writeFileSync('dist/tokens-dark.css', darkCSS);

console.log('✅ Design tokens built successfully!');
console.log('📁 Files generated:');
console.log('  - dist/tokens.css (default theme)');
console.log('  - dist/tokens-dark.css (dark theme)');