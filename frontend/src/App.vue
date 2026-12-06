<template>
  <header></header>
  <main>
    <router-view> </router-view>
  </main>
</template>

<script lang="ts"></script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

ul {
  list-style: none;
  padding: 0;
}

main {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
}
</style>
