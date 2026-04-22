# ESLint 示範專案（導覽）

一個從零到 Vue 的 ESLint 教學示範。三個資料夾依序對照「沒規範 → 基礎規範 → Vue 專案實戰」的學習曲線。

## 🗺️ 建議學習順序

| 順序 | 資料夾 | 定位 | 你會學到 |
|------|--------|------|----------|
| 1 | [`unuse-eslint/`](./unuse-eslint) | 對照組，**無** ESLint | 親身體會「沒有 Lint 時錯誤到執行才爆」 |
| 2 | [`use-eslint/`](./use-eslint) | 純 JS + Flat Config | ESLint 9 的最小可運作設定、recommended 規則集 |
| 3 | [`vue-eslint/`](./vue-eslint) | Vue 3 + Vite 實戰 | eslint-plugin-vue、自訂 rules、VSCode 自動修復 |

## 🚀 快速試跑

每個有設定的資料夾都可獨立安裝並 lint：

```bash
# 基礎示範
cd use-eslint
pnpm install
npx eslint .          # 預期看到 no-const-assign 報錯

# Vue 示範（錯誤會最多，故意的）
cd ../vue-eslint
pnpm install
pnpm lint             # 內建 eslint . --fix
```

## 🧰 前置需求

- Node.js 18+
- 套件管理器：pnpm／npm／yarn 皆可（範例以 pnpm 為主）
- VSCode 建議擴充：
  - [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
  - [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)（Vue 專案）

## 📖 延伸閱讀

- [ESLint 官方文件](https://eslint.org/)
- [eslint-plugin-vue 文件](https://eslint.vuejs.org/)
- [@eslint/config-inspector](https://www.npmjs.com/package/@eslint/config-inspector)：可視化檢視你目前的 Flat Config

  ```bash
  pnpx @eslint/config-inspector@latest
  ```
