<script setup>
/**
 * 【錯誤示範檔】本檔刻意保留多個違規寫法，請執行 `pnpm lint` 觀察報錯。
 *
 * 涵蓋規則：
 *   - eqeqeq / vue/eqeqeq：必須使用 === 嚴格比較
 *   - vue/no-undef-components：template 使用未 import 的元件
 *   - vue/no-undef-properties：template 引用了 script 沒宣告的變數
 *
 * 要讓本檔通過 lint，需要：
 *   1. 將 == 全部改為 ===
 *   2. import HelloWorld from './components/HelloWorld.vue'
 *   3. 在 <script setup> 中 const text = '...'
 */

/** @type {number} */
const a = 1;

// ❌ 違反 `eqeqeq`：寬鬆比較會做型別轉換，常見陷阱如 `0 == ''` 為 true。
if (a == 1) {
  console.log("a is 1");
}
</script>

<template>
  <!-- ❌ 違反 vue/no-undef-components：HelloWorld 未在本檔 import / 註冊 -->
  <HelloWorld />
  Hello World

  <!-- ❌ 違反 vue/no-undef-properties：text 未在 <script setup> 中宣告 -->
  {{ text }}

  <!-- ❌ 違反 vue/eqeqeq：template 中的 == 同樣會被抓 -->
  {{ a == 1 ? "a is 1" : "a is not 1" }}

  <!-- ✅ 正確寫法：使用嚴格比較 -->
  {{ a === 1 ? "a is 1" : "a is not 1" }}
</template>

<style scoped></style>
