<template>
  <button @click="emits('button-click')">{{ buttonTitle }}</button>
</template>
<script setup>
const props = defineProps({
  buttonTitle: String,
});

const emits = defineEmits(["button-click"]);
</script>
<style scoped>
button {
  border-radius: 5px;
  border: none;
  box-shadow: 0px 1px 5px 2px rgb(0, 0, 0);
  width: 150px;
  height: 40px;
  background-color: rgb(37, 37, 37);
  color: rgb(255, 255, 255);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  margin-right: auto;
  font-size: 1.1rem;
}
button:hover {
  background-color: rgb(58, 58, 58);
  cursor: pointer;
}
</style>
