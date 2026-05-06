// Img and container
const pokeImg = document.getElementById("poke-img");
const pokeContainer = document.getElementById("poke-container");

// Get pokemon name
const pokeInput = document.getElementById("get-name");
const getName = document.getElementById("search");

// Change mode
const body = document.getElementsByTagName("body");
const labelMode = document.querySelector(".mode");
const inputMode = document.getElementById("inputMode");

inputMode.addEventListener("change", () => {
  const inputChecked = inputMode.checked;
  // Change the label text
  labelMode.textContent = inputChecked ? "Light mode" : "Dark mode";
  labelMode.style.color = inputChecked ? "var(--white)" : "var(--black)";
  // Change the background color
  body[0].style.backgroundColor = inputChecked
    ? "var(--black)"
    : "var(--white)";

  // Change input search background color and text color
  pokeInput.style.color = inputChecked ? "var(--white)" : "var(--black)";
  pokeInput.style.backgroundColor = inputChecked
    ? "var(--black)"
    : "var(--white)";
});

// Show pokemon card
let name;
getName.addEventListener("click", () => {
  name = pokeInput.value;
  fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);

      // Clean container
      pokeContainer.innerHTML = "";
      // Create html
      let newHtml = `
      <article class="card">
          <div class="card__img-container">
            <img
              id="poke-img"
              class="card__img"
              src="${data["sprites"]["other"]["dream_world"]["front_default"]}"
              alt="Imágen del pokemon"
            />
          </div>
          <div class="card__info">
            <h3 class="card__name">
              <span class="card__id">#${data.id}</span> ${data.name.toUpperCase()}
            </h3>
            <ul class="card__type" id="poke-types">
            ${data.types.map((el) => `<li class='card__type-${el.type["name"]}'>${el.type["name"]}</li>`).join("")}
            </ul>
            <div class="card__extra-info">
              <p id="poke-height">${data.height}M</p>
              <p id="poke-weight">${data.weight}KG</p>
            </div>
          </div>
      </article>
        `;
      // Insert card into container
      pokeContainer.insertAdjacentHTML("afterbegin", newHtml);
    })
    .catch((err) => {
      pokeContainer.innerHTML = "";
      let newHtml = `<p class='error'>El nombre no es válido ⚠️. Por favor, intente de nuevo.</p>`;
      pokeContainer.insertAdjacentHTML("afterbegin", newHtml);
    });
});
