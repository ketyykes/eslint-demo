/**
 * Vue 3 專案的 ESLint Flat Config 範例
 * ------------------------------------------------------------
 * 本檔把「JS 官方 recommended」與「eslint-plugin-vue 的 flat/essential、flat/recommended」
 * 疊加組合，再於最後一個區塊覆寫／追加本專案重視的規則。
 *
 * Flat Config 合併原則：後面的設定可以覆寫前面的設定，
 * 因此「自訂 rules」通常放在最後，確保客製規則不會被 preset 蓋掉。
 */

import js from "@eslint/js";
import pluginVue from "eslint-plugin-vue";

export default [
  {
    // 【區塊 1】指定要進行 lint 的檔案 glob。
    // 未列在此 glob 內的檔案（例如 *.ts）將被 ESLint 略過。
    name: "app/files-to-lint",
    files: ["**/*.{js,mjs,jsx,vue}"],
  },

  {
    // 【區塊 2】指定要排除的路徑。
    // dist/coverage 等產出物不應被 lint，既耗時又無意義。
    name: "app/files-to-ignore",
    ignores: ["**/dist/**", "**/dist-ssr/**", "**/coverage/**"],
  },

  // 【區塊 3】載入 JS 官方 recommended 規則（no-unused-vars、no-const-assign 等）。
  js.configs.recommended,

  // 【區塊 4】eslint-plugin-vue 的 `flat/essential`
  // → 只包含「會造成執行錯誤」的關鍵 Vue 規則，是 Vue 專案的底線。
  ...pluginVue.configs["flat/essential"],

  // 【區塊 5】eslint-plugin-vue 的 `flat/recommended`
  // → 在 essential 之上再加「社群最佳實踐」，包含寫法風格與可維護性規則。
  ...pluginVue.configs["flat/recommended"],

  {
    // 【區塊 6】客製化規則：覆寫／追加專案特別在意的檢查項目。
    rules: {
      // 禁止在 template 使用未註冊／未 import 的元件。
      // 觸發情境：在 App.vue 使用 <HelloWorld /> 但沒 import。
      "vue/no-undef-components": "error",

      // 禁止在 template 使用 script 沒定義的變數／屬性。
      // 觸發情境：template 出現 {{ text }} 但 script 中並無 text。
      "vue/no-undef-properties": "error",

      // Vue template 內也強制使用 === / !==（避免型別轉換陷阱）。
      "vue/eqeqeq": "warn",

      // props / data / computed / methods 中宣告卻沒用到的欄位會被抓出。
      "vue/no-unused-properties": "error",

      // 在 defineEmits 宣告但實際從未 emit 的事件會被抓出；
      // 也會抓 emit 了但沒宣告的事件（名稱拼錯最容易中）。
      "vue/no-unused-emit-declarations": "error",

      // map/filter/reduce 等陣列方法的 callback 必須 return，
      // 否則整條 pipeline 會得到一堆 undefined。
      "array-callback-return": "error",

      // JS 程式碼（非 template）強制 === / !==。
      eqeqeq: "warn",
    },
  },
];
