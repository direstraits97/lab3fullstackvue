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
              <!--Foreach som skapar en ny rad för varje objekt i API:et.-->
              <td>{{ game.name }}</td>
              <td>{{ game.year ?? "-" }}</td>
              <!--År är inte ett måste, så om det uteblir skrivs ett '-' ur istället.-->
              <td>{{ game.played ? "Ja" : "Nej" }}</td>
              <!--Om värdet är true så skrivs 'Ja' ut, annars 'Nej'.-->
              <td>
                <Button
                  button-title="Radera"
                  @button-click="deleteGame(game._id)"
                />
                <!--Knapp-komponent används tillsammans med text som ska finnas i knappen. Vid klick triggas delete-funktion där id skickas med som argument.-->
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2>Lägg till spel</h2>
      <form @submit.prevent="onSubmit">
        <!--Förhindra formulärinnehåll från att hamna i adressraden.-->
        <p class="error">{{ error }}</p>
        <!--Plats för felmeddelande. (reaktivitet)-->
        <div class="labelinput">
          <label for="gamename">Namn:*</label>
          <input
            type="text"
            id="gamename"
            name="name"
            v-model="name"
            class="inputsize"
          />
          <!--Exempel på ref som kopplas samman med ett inputfält. (two-way-binding)-->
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
        <!--Bekräftelsemeddelande-->
        <div class="buttonholder">
          <Button button-title="Lägg till" @button-click="addGame()" />
          <!--Funktion för att lägga till spel i API:et.-->
        </div>
      </form>
    </section>
  </main>
</template>
<script setup>
import Button from "@/components/Button.vue"; //Importera komponent.
import { ref } from "vue"; //Reaktiva variabler.

fetchData();

const gameData = ref([]); //Plats för array med speldata.
const url = "http://localhost:3000/games"; //API
//Variabler för formulär-input.
const name = ref("");
const year = ref("");
const played = ref("");
//Variabler för att skriva ut fel-/bekräftelsemeddelande.
const error = ref("");
const confirmation = ref("");

async function fetchData() {
  try {
    const response = await fetch(url);
    gameData.value = await response.json(); //Data som överförs till platsen för speldata (global tillgång).
  } catch (error) {
    console.log("Något gick fel: " + error);
  }
}

async function addGame() {
  //Nollställa meddelanden.
  error.value = "";
  confirmation.value = "";
  //Samlad formulärinformation.
  let gameInfo = {
    name: name.value,
    year: year.value,
    played: played.value,
  };
  //felkontroll om obligatoriska fält är tomma.
  if (gameInfo.name == "" || gameInfo.played == "") {
    error.value = "Namn och om spelet har spelats eller inte är obligatoriskt!"; //Felmeddelande.
    return;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(gameInfo), //Omvandlad JSON-data med samlad formulärinput.
    });
    name.value = "";
    year.value = "";
    played.value = "";

    confirmation.value = "Spel tillagt!"; //Bekräftelse.

    fetchData(); //Uppdatera efter förändring av API.
  } catch (error) {
    console.log("Något gick fel: " + error);
  }
}

async function deleteGame(id) {
  try {
    const response = await fetch(url + "/" + id, {
      method: "DELETE",
    }); //id som registrerats i varje skapad knapp i foreachen under template skickas med som argument för att anropa DELETE.
    fetchData(); //Uppdatera efter förändring av API.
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
