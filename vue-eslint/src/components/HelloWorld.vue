<script setup>
/**
 * 【錯誤示範檔】本檔示範三條常見的 Vue 規則違規。
 *
 * 涵蓋規則：
 *   - vue/no-unused-properties：props 宣告了 msg 但 template 沒用到
 *   - vue/no-unused-emit-declarations：宣告 addTodo，實際 emit 的卻是 addTodos（拼錯）
 *   - array-callback-return：map 的 callback 沒有 return
 *
 * 同時此檔也暗藏一個一般 JS 錯誤：
 *   - no-use-before-define / ReferenceError：`arr2` 在自己被宣告前就被讀取
 */

// ❌ 違反 `vue/no-unused-properties`：
//    msg 被宣告為 prop，但下方 template 完全沒引用它。
//    修正：在 <template> 使用 {{ msg }}，或移除此 prop 宣告。
defineProps({
  msg: {
    type: String,
    required: true,
  },
});

// ❌ 違反 `vue/no-unused-emit-declarations`：
//    defineEmits 宣告了 "addTodo"，但下面 emit("addTodos")（多一個 s）。
//    這會導致父層監聽 @addTodo 永遠收不到事件；lint 會同時抱怨
//    「宣告了沒用的 addTodo」與「發送了沒宣告的 addTodos」。
const emit = defineEmits(["addTodo"]);

const addTodo = () => {
  emit("addTodos");
};

// ❌ 違反 `array-callback-return`：
//    map callback 內只有條件賦值，沒有 return，
//    導致 arr2 最終會是一個全是 undefined 的陣列。
//    另外此行 `arr2` 在自身宣告的右側就被取用，執行時會 ReferenceError —
//    這也是 ESLint recommended 的 no-use-before-define 會抓到的問題。
const arr = [];

const arr2 = arr2.map((item) => {
  if (item === 1) {
    item = 2;
  }
  // 缺少 return → lint 會在此報錯
});
</script>

<template>
  <h1>Hello World</h1>
</template>

<style scoped></style>
