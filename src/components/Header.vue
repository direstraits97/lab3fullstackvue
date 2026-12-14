<template>
  <header>
    <div id="logoandtitle">
      <RouterLink to="/">
        <img
          src="/src/assets/logo.svg"
          alt="Till startsidan"
          fetchpriority="high"
        />
      </RouterLink>
      <h1>Josefine's Spellista</h1>
    </div>
    <div>
      <picture>
        <source
          srcset="/src/assets/banner-L.avif"
          type="image/avif"
          media="(min-width: 1025px)"
        />
        <img
          src="/src/assets/banner-L.jpg"
          alt="Händer på en konsolkontroll."
          id="banner"
          fetchpriority="high"
        />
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
  max-width: 2000px;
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

@media (max-width: 600px) {
  ul {
    flex-direction: column;
    text-align: center;
    padding-left: 0;
    margin: 0;
    gap: 0;
    border-top: 1px solid white;
  }
  nav {
    padding-right: 0;
    padding-top: 0;
    padding-bottom: 0;
    width: 100%;
    display: block;
  }
  li {
    border-bottom: 1px solid white;
    padding-top: 5%;
    padding-bottom: 5%;
  }
}
</style>
