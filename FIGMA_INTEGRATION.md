# 🎨 Figma Integration Guide

Design TokenをFigmaと連携させる完全ガイドです。デザイナーとエンジニアの効率的な協業を実現します。

## 🚀 連携方法の選択肢

### 1. **Figma Variables（推奨）**
Figmaの公式変数機能を使用した最新の連携方法

### 2. **Tokens Studio Plugin**
最も人気のあるサードパーティプラグイン

### 3. **Design Tokens Plugin**
軽量なトークン同期プラグイン

---

## 📁 生成されるファイル

```
exports/
├── figma-variables.json    # Figma Variables形式
├── tokens-studio.json      # Tokens Studio Plugin形式
└── design-tokens.json      # 汎用形式
```

---

## 🎯 方法1: Figma Variables（推奨）

### ステップ1: トークンをエクスポート

```bash
npm run export:figma
```

### ステップ2: Figmaで変数を作成

1. **Figmaファイルを開く**
2. **Variables panel** を開く（右パネル）
3. **Import variables** をクリック
4. `exports/figma-variables.json` をアップロード

### ステップ3: モードを設定

```
Foundation Collection:
├── Light Mode (default)
└── Dark Mode
```

### ステップ4: デザインで使用

```
コンポーネントのプロパティで：
Fill: {Foundation/color/system/action/primary/default}
```

---

## 🔗 方法2: Tokens Studio Plugin

### ステップ1: プラグインをインストール

1. **Figma Community** で "Tokens Studio" を検索
2. プラグインをインストール

### ステップ2: トークンを同期

1. プラグインを起動
2. **Settings** > **Sync providers**
3. **JSON** を選択
4. `exports/tokens-studio.json` をアップロード

### ステップ3: テーマを適用

```
Themes:
├── global (Foundation tokens)
├── light (Light theme)
└── dark (Dark theme)
```

### ステップ4: スタイルを生成

1. **Tools** タブを開く
2. **Create styles** をクリック
3. 全てのトークンがFigma Stylesとして作成される

---

## ⚙️ 自動同期セットアップ

### GitHub Actions を使用した自動同期

1. **GitHub Secrets を設定**:
   ```
   FIGMA_TOKEN: your_figma_personal_access_token
   FIGMA_FILE_KEY: your_figma_file_key
   ```

2. **GitHub Actions ファイルを配置**:
   ```
   .github/workflows/figma-sync.yml
   ```

3. **トークンを更新時に自動同期**:
   - `tokens/` フォルダの変更を検知
   - 自動的にFigmaに同期

### Figma Personal Access Token の取得

1. **Figma Settings** > **Personal access tokens**
2. **Create new token** をクリック
3. 適切なスコープを選択：
   - `file:read`
   - `file:write` 
   - `variables:read`
   - `variables:write`

---

## 🎨 Design to Code ワークフロー

### デザイナーの作業フロー

1. **Figmaでデザイン作成**
   - Variables/Stylesを使用してデザイン
   - 一貫性のあるデザインシステムを構築

2. **トークンの更新**
   - 新しいカラーやサイズが必要な場合
   - GitHubのトークンファイルをPull Request

3. **自動同期**
   - PRマージ後、自動的にFigmaに同期
   - デザインで新しいトークンが利用可能

### エンジニアの作業フロー

1. **トークンの更新**
   ```bash
   # 新しいトークンを追加
   vim tokens/reference/color.json
   
   # ビルド & エクスポート
   npm run build
   
   # デプロイ
   npm run dev
   ```

2. **コンポーネントの実装**
   ```javascript
   // CSS変数を使用
   background: var(--color-system-action-primary-default);
   ```

3. **Figmaとの整合性確認**
   - デザインとコードの自動整合性チェック
   - Visual Regression Testing

---

## 🔄 双方向同期

### Figma → Code

1. **Figma Variables Export Plugin**
2. **変更の検知とPull Request作成**
3. **自動テスト & デプロイ**

### Code → Figma

1. **トークンファイルの更新**
2. **GitHub Actions トリガー**
3. **Figma Variables 自動更新**

---

## 🛠️ トラブルシューティング

### よくある問題

#### 1. 色の値が正しく同期されない
```bash
# カラーフォーマットを確認
echo "HEX: #3b82f6"
echo "RGB: rgb(59, 130, 246)" 
echo "RGBA: rgba(59, 130, 246, 1)"
```

#### 2. フォントサイズの単位問題
```javascript
// remをpxに変換
const baseFontSize = 16; // px
const remValue = 1.125; // rem
const pxValue = remValue * baseFontSize; // 18px
```

#### 3. トークン名の競合
```
命名規則の統一:
❌ button-primary-bg
✅ color-system-action-primary-default
```

---

## 📊 同期状況の監視

### ヘルスチェック スクリプト

```bash
# トークンの整合性をチェック
npm run validate:tokens

# Figmaとの同期状況を確認  
npm run check:figma-sync

# ビジュアル差分をチェック
npm run visual:diff
```

### ダッシュボード

- **同期ステータス**: ✅ All synced
- **最終更新**: 2024-10-04 18:00
- **変更されたトークン**: 3 tokens updated

---

## 🎉 ベストプラクティス

### 1. **トークンの命名規則**
```
カテゴリ-タイプ-アイテム-バリアント-状態
color-system-action-primary-hover
```

### 2. **テーマの構造**
```
Foundation (Reference Tokens)
├── Light Theme (System Tokens)
└── Dark Theme (System Tokens)
```

### 3. **変更管理**
- すべての変更をGit で管理
- Pull Request でレビュー
- 自動テストで整合性確認

### 4. **ドキュメント**
- トークンの用途を明確に記載
- 変更履歴を残す
- デザイナー向けの使用ガイドを作成

---

## 🔮 今後の拡張

### 1. **アニメーション トークン**
```json
{
  "motion": {
    "duration": {
      "fast": { "value": "150ms", "type": "duration" },
      "normal": { "value": "300ms", "type": "duration" }
    }
  }
}
```

### 2. **レスポンシブ トークン**
```json
{
  "breakpoint": {
    "mobile": { "value": "768px", "type": "dimension" },
    "desktop": { "value": "1024px", "type": "dimension" }
  }
}
```

### 3. **セマンティック トークン**
```json
{
  "semantic": {
    "error": { "value": "{color.system.feedback.error.text}", "type": "color" },
    "success": { "value": "{color.system.feedback.success.text}", "type": "color" }
  }
}
```

---

これでFigmaとの完全な連携が実現され、デザインシステムの運用が効率化されます！ 🎨✨