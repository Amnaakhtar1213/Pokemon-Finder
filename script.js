async function fetchData() {
  try {
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if (!response.ok) {
      throw new Error("Could not fetch resources");
    }

    const data = await response.json();

    if (data.sprites && data.sprites.front_default) {
      const pokemonSprite = data.sprites.front_default;
      const imgElement = document.getElementById("pokemonSprite");
      imgElement.src = pokemonSprite;
      imgElement.style.display = "block";
      console.log("Sprite URL:", pokemonSprite);
    } else {
      console.error("No sprite found for this Pokémon");
    }
  } catch (error) {
    console.error(error);
  }
}

function reset() {
  const pokemonName = document.getElementById("pokemonName");
  const imgElement = document.getElementById("pokemonSprite");

  pokemonName.value = "";
  imgElement.src = "";
  imgElement.style.display = "none";
}