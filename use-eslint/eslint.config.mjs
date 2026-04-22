/**
 * ESLint 9 Flat Config（扁平設定檔）範例
 * ------------------------------------------------------------
 * Flat Config 是 ESLint 9 起的預設設定格式，取代舊有的 `.eslintrc.*`。
 * 它 export 一個「陣列」，陣列中每個物件都是一份設定，ESLint 會由上至下合併。
 *
 * 本檔做了兩件事：
 *   1. 告訴 ESLint 程式碼跑在瀏覽器環境（定義 window、document 等全域變數）
 *   2. 套用 @eslint/js 官方推薦規則（包含 no-const-assign、no-unused-vars 等）
 */

// `globals` 提供各執行環境（browser、node、es2021...）預先定義好的全域變數清單。
// 若不設定，ESLint 會認為 `window`、`document` 是未定義變數而觸發 `no-undef`。
import globals from "globals";

// `@eslint/js` 是 ESLint 官方維護的 JavaScript 核心規則集。
// 其中 `configs.recommended` 就是大家常講的「recommended 規則集」，
// 內含 no-const-assign、no-unused-vars、no-undef、no-dupe-keys 等經典規則。
import pluginJs from "@eslint/js";

/** @type {import('eslint').Linter.Config[]} */
export default [
	// 【設定區塊 1】指定語言選項
	// `languageOptions.globals` 提示 ESLint 哪些識別字是合法的全域變數。
	// 這裡把 browser 全域（window、document、alert...）全部納入，避免誤報 no-undef。
	{ languageOptions: { globals: globals.browser } },

	// 【設定區塊 2】套用官方推薦規則集
	// 這一行相當於開啟數十條業界共識的安全規則，是 ESLint 入門最省事的起手式。
	pluginJs.configs.recommended,
];
