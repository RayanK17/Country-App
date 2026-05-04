const container = document.getElementById("container");
const search = document.getElementById("search");

/* LOADING STATE */
container.innerHTML = "<p class='status'>Loading countries...</p>";

fetch("https://country-app-5eou.onrender.com/countries")
  .then(res => {
    if (!res.ok) throw new Error("Server error");
    return res.json();
  })
  .then(data => {
    container.innerHTML = "";

    renderCountries(data);

    /* SEARCH */
    search.addEventListener("input", () => {
      const value = search.value.toLowerCase();

      const filtered = data.filter(country =>
        country.name.toLowerCase().includes(value) ||
        country.region.toLowerCase().includes(value)
      );

      if (filtered.length === 0) {
        container.innerHTML = "<p class='status'>No countries found</p>";
      } else {
        renderCountries(filtered);
      }
    });
  })
  .catch(() => {
    container.innerHTML = "<p class='status error'>Failed to load data</p>";
  });


/* RENDER FUNCTION */
function renderCountries(list) {
  container.innerHTML = "";

  list.forEach(country => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${country.name}</h3>
      <img src="${country.flag}" alt="${country.name}" />
      <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
      <p><strong>Region:</strong> ${country.region}</p>
      <p><strong>Capital:</strong> ${country.capital}</p>
    `;

    container.appendChild(card);
  });
}