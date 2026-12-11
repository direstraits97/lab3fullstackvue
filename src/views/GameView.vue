<template>
  <main>
    <section>
      <h2>Spel</h2>
      <table>
        <thead>
          <tr>
            <td>Namn</td>
            <td>År</td>
            <td>Spelat</td>
            <td>Ta bort</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>The Witcher 3</td>
            <td>2015</td>
            <td>Ja</td>
            <td><Button /></td>
          </tr>
        </tbody>
      </table>
    </section>
  </main>
</template>
<script setup>
import Button from "@/components/Button.vue";
</script>
<style scoped></style>
