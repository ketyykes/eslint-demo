/**
 * 【基礎組】此檔刻意保留錯誤寫法，請執行以下指令觀察 ESLint 報錯：
 *
 *   pnpm install
 *   npx eslint .
 *
 * 預期會看到 `no-const-assign` 規則報錯（屬於 @eslint/js 的 recommended 規則集）。
 * 設定檔請見 `./eslint.config.mjs`。
 */

// ❌ 違反規則：`no-const-assign`（recommended）
//    const 宣告的變數不能被重新賦值。
const a = 1;

// ❌ 同上：此行會觸發 ESLint 報錯。
//    修正方式（任選其一）：
//      1. 將 `const a` 改為 `let a`
//      2. 移除下面這行重新賦值
a = 2;
