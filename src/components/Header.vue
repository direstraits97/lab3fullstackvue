<template>
  <header>
    <div id="logoandtitle">
      <RouterLink to="/">
        <img src="/src/assets/logo.svg" alt="Till startsidan" />
      </RouterLink>
      <h1>Josefine's Spellista</h1>
    </div>
    <div>
      <picture>
        <source srcset="/src/assets/banner.avif" type="image/avif" />
        <img src="/src/assets/banner.jpg" alt="" id="banner" />
      </picture>
    </div>
    <div>
      <nav>
        <ul>
          <li>
            <RouterLink to="/" activeClass="active" class="navlink">
              Startsida
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/spel" class="navlink" activeClass="active">
              Spel
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/information" class="navlink" activeClass="active">
              Information
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
<script setup></script>
<style scoped>
#logoandtitle {
  background-image: linear-gradient(
    to right,
    rgb(104, 71, 117),
    rgb(143, 65, 34)
  );
  display: flex;
  justify-content: space-between;
  padding-left: 3%;
  padding-right: 3%;
  align-items: center;
}
#logoandtitle img {
  width: 100px;
  height: 100px;
}
#banner {
  width: 100%;
}
header {
  background-color: black;
}
nav {
  font-family: "Google Sans", sans-serif;
  padding-top: 1%;
  padding-bottom: 1%;
  padding-right: 70px;
  display: flex;
  justify-content: flex-end;
}
ul {
  list-style: none;
  display: flex;
  gap: 3rem;
  font-size: 1.2rem;
}
.navlink {
  position: relative;
  color: white;
  text-decoration: none;
  border-bottom: 3px solid black;
}
.navlink:hover {
  border-color: white;
}
.active {
  border-color: white;
}
</style>
