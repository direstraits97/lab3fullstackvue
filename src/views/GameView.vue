<template>
  <main>
    <section>
      <h2>Spel</h2>
      <div id="tablecontainer">
        <table>
          <thead>
            <tr>
              <th>Namn</th>
              <th>År</th>
              <th>Spelat</th>
              <th>Radera</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="game in gameData" :key="game.id">
              <td>{{ game.name }}</td>
              <td>{{ game.year ?? "-" }}</td>
              <td>{{ game.played ? "Ja" : "Nej" }}</td>
              <td>
                <Button button-title="Radera" @click="deleteGame(game._id)" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2>Lägg till spel</h2>
      <form>
        <div class="labelinput">
          <label for="gamename">Namn:</label>
          <input type="text" id="gamename" name="gamename" />
        </div>
        <br />
        <div class="labelinput">
          <label for="gameyear">År:</label>
          <input type="number" id="gameyear" name="gameyear" />
        </div>
        <br />
        <p>Spelat:</p>
        <div class="radio">
          <div class="labelinputradio">
            <label for="yes">Ja</label>
            <input type="radio" id="yes" name="played" value="true" />
          </div>
          <div class="labelinputradio">
            <label for="no">Nej</label>
            <input type="radio" id="no" name="played" value="false" />
          </div>
        </div>
        <div class="buttonholder">
          <Button button-title="Lägg till" />
        </div>
      </form>
    </section>
  </main>
</template>
<script setup>
import Button from "@/components/Button.vue";
import { ref } from "vue";

const gameData = ref([]);
const url = "http://localhost:3000/games";

async function fetchData() {
  try {
    const response = await fetch(url);
    gameData.value = await response.json();
  } catch (error) {
    console.log("Något gick fel");
  }
}
fetchData();

async function deleteGame(id) {
  try {
    const response = await fetch(url + "/" + id, {
      method: "DELETE",
    });
    fetchData();
  } catch (error) {
    console.log("Spelet gick inte att radera: " + error);
  }
}
</script>
<style scoped>
table {
  font-family: "Google Sans", sans-serif;
  border: 1px solid black;
  width: 100%;
  text-align: center;
  border-collapse: collapse;
  background-color: rgb(202, 202, 202);
}
tr {
  border-bottom: 1px solid black;
}
td {
  padding: 0.7rem;
}
th {
  padding: 0.7rem;
}
form {
  font-family: "Google Sans", sans-serif;
  width: 80%;
  margin-left: auto;
  margin-right: auto;
}
.labelinput {
  display: flex;
  flex-direction: column;
}
.radio {
  display: flex;
  gap: 2rem;
}
.labelinputradio {
  display: flex;
  align-items: center;
}

@media (max-width: 600px) {
  #tablecontainer {
    overflow-x: auto;
  }
}
</style>
