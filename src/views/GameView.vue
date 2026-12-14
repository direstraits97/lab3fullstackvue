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
                <Button
                  button-title="Radera"
                  @button-click="deleteGame(game._id)"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2>Lägg till spel</h2>
      <form @submit.prevent="onSubmit">
        <p class="error">{{ error }}</p>
        <div class="labelinput">
          <label for="gamename">Namn:*</label>
          <input
            type="text"
            id="gamename"
            name="name"
            v-model="name"
            class="inputsize"
          />
        </div>
        <br />
        <div class="labelinput">
          <label for="gameyear">År:</label>
          <input
            type="number"
            id="gameyear"
            name="year"
            v-model="year"
            class="inputsize"
          />
        </div>
        <br />
        <p>Spelat:*</p>
        <div class="radio">
          <div class="labelinputradio">
            <label for="yes">Ja</label>
            <input
              type="radio"
              id="yes"
              name="played"
              value="true"
              v-model="played"
              class="radiosize"
            />
          </div>
          <div class="labelinputradio">
            <label for="no">Nej</label>
            <input
              type="radio"
              id="no"
              name="played"
              value="false"
              v-model="played"
              class="radiosize"
            />
          </div>
        </div>
        <p class="confirmation">{{ confirmation }}</p>
        <div class="buttonholder">
          <Button button-title="Lägg till" @button-click="addGame()" />
        </div>
      </form>
    </section>
  </main>
</template>
<script setup>
import Button from "@/components/Button.vue";
import { ref } from "vue";

fetchData();

const gameData = ref([]);
const url = "http://localhost:3000/games";
const name = ref("");
const year = ref("");
const played = ref("");
const error = ref("");
const confirmation = ref("");

async function fetchData() {
  try {
    const response = await fetch(url);
    gameData.value = await response.json();
  } catch (error) {
    console.log("Något gick fel: " + error);
  }
}

async function addGame() {
  error.value = "";
  confirmation.value = "";
  let gameInfo = {
    name: name.value,
    year: year.value,
    played: played.value,
  };

  if (gameInfo.name == "" || gameInfo.played == "") {
    error.value = "Namn och om spelet har spelats eller inte är obligatoriskt!";
    return;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(gameInfo),
    });
    name.value = "";
    year.value = "";
    played.value = "";

    confirmation.value = "Spel tillagt!";

    fetchData();
  } catch (error) {
    console.log("Något gick fel: " + error);
  }
}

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
  padding: 1rem;
}
th {
  padding: 1rem;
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
  gap: 4rem;
}
.labelinputradio {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.radiosize {
  width: 25px;
  height: 25px;
  margin: 0;
}
.inputsize {
  height: 25px;
}

@media (max-width: 600px) {
  #tablecontainer {
    overflow-x: auto;
  }
  .radio {
    flex-direction: column;
  }
  .labelinputradio {
    justify-content: space-between;
  }
}
</style>
