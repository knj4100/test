# Lit Design System with Design Tokens

Design Tokenを活用したモダンなWebコンポーネントライブラリです。serendie/design-tokenリポジトリのアーキテクチャを参考に、一貫性のあるデザインシステムを構築しています。

## 🚀 特徴

- **Design Token System**: セマンティックトークンとリファレンストークンによる階層化された設計
- **Multi-theme Support**: ライト・ダークテーマの切り替え機能
- **10種類のコンポーネント**: Button, Input, Card, Modal, Tabs, Progress, Dropdown, Tooltip, Toggle, Alert
- **Lit Web Components**: 最新のWeb標準を使用した軽量で高性能なコンポーネント
- **Type-safe**: TypeScriptによる型安全な実装

## 📁 プロジェクト構造

```
├── tokens/
│   ├── reference/          # 基本的な値（色、サイズ、フォントなど）
│   │   ├── color.json
│   │   ├── spacing.json
│   │   ├── typography.json
│   │   └── border.json
│   └── system/             # セマンティックトークン（用途別の値）
│       ├── color.default.json
│       ├── color.dark.json
│       └── component.json
├── components/             # Litコンポーネント
├── dist/                   # 生成されたCSSトークン
└── build-tokens.js         # トークンビルドスクリプト
```

## 🛠️ セットアップ

```bash
# 依存関係のインストール
npm install

# デザイントークンのビルド
npm run build:tokens

# 開発サーバーの起動
npm run dev
```

## 🎨 Design Token システム

### リファレンストークン

基本的な値を定義します：

```json
{
  "color": {
    "reference": {
      "blue": {
        "500": { "value": "#3b82f6", "type": "color" }
      }
    }
  }
}
```

### システムトークン

用途別のセマンティックな値を定義します：

```json
{
  "color": {
    "system": {
      "action": {
        "primary": {
          "default": { "value": "{color.reference.blue.500}", "type": "color" }
        }
      }
    }
  }
}
```

### 生成されるCSS

```css
:root {
  --color-system-action-primary-default: #3b82f6;
}

[data-theme="dark"] {
  --color-system-action-primary-default: #60a5fa;
}
```

## 🧩 コンポーネント使用法

### Basic Button

```html
<button-component variant="primary">Click me</button-component>
```

### Alert with different types

```html
<alert-component type="success" message="Success message"></alert-component>
<alert-component type="error" message="Error message" dismissible></alert-component>
```

### Theme Switcher

```html
<theme-switcher></theme-switcher>
```

## 🌓 テーマシステム

### ライト/ダークテーマの切り替え

テーマ切り替えは`data-theme`属性によって制御されます：

```javascript
// ダークテーマに切り替え
document.documentElement.setAttribute('data-theme', 'dark');

// ライトテーマに戻す
document.documentElement.removeAttribute('data-theme');
```

### カスタムテーマの追加

1. 新しいシステムトークンファイルを作成：
   ```json
   // tokens/system/color.custom.json
   {
     "color": {
       "system": {
         "action": {
           "primary": {
             "default": { "value": "#ff6b6b", "type": "color" }
           }
         }
       }
     }
   }
   ```

2. ビルドスクリプトに設定を追加：
   ```javascript
   const customConfig = {
     source: [
       'tokens/reference/**/*.json',
       'tokens/system/color.custom.json',
       'tokens/system/component.json'
     ],
     // ...
   };
   ```

## 🎯 Design Token のベストプラクティス

### 1. 階層化された命名規則

```
category-type-item-variant-state
例: color-system-action-primary-hover
```

### 2. セマンティックな意味付け

❌ **避けるべき例:**
```css
--color-blue-500: #3b82f6;
```

✅ **推奨される例:**
```css
--color-system-action-primary-default: #3b82f6;
```

### 3. 参照の活用

```json
{
  "button": {
    "primary": {
      "background": { "value": "{color.system.action.primary.default}" }
    }
  }
}
```

## 📦 ビルドシステム

デザイントークンは以下の手順で処理されます：

1. **Token Definition**: JSONファイルでトークンを定義
2. **Reference Resolution**: `{token.path}`形式の参照を解決
3. **CSS Generation**: CSS Custom Propertiesを生成
4. **Theme Variants**: テーマごとに異なるCSSファイルを出力

## 🔧 カスタマイズ

### 新しいコンポーネントの追加

1. コンポーネント固有のトークンを定義：
   ```json
   {
     "component": {
       "system": {
         "newComponent": {
           "padding": { "value": "{spacing.reference.scale.4}" }
         }
       }
     }
   }
   ```

2. Litコンポーネントでトークンを使用：
   ```javascript
   static styles = css`
     .new-component {
       padding: var(--component-system-newComponent-padding);
     }
   `;
   ```

## 🎉 完成！

このDesign Tokenシステムにより、以下が実現されます：

- **一貫性**: 全コンポーネントで統一されたデザイン
- **拡張性**: 新しいテーマやコンポーネントの簡単な追加
- **保守性**: 中央集権的なデザイン管理
- **開発効率**: デザイナーとエンジニアの円滑な協業

デザインシステムをお楽しみください！ 🎨✨