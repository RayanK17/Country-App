// create an express server that runs on port 5000 and has a /countries route that fetches data from restcountries API and returns name, flag, population, region, capital
const express = require('express');
const axios = require('axios');
const cors = require('cors');   

const app = express();
app.use(cors());

const PORT = 5000;

app.get("/countries", async (req, res) => {
  try {
    const response = await axios.get("https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital");

    const countries = response.data.map(country => ({
      name: country.name.common,
      flag: country.flags.png,
      population: country.population,
      region: country.region,
      capital: country.capital ? country.capital[0] : "N/A"
    }));

    res.json(countries);
  } catch (error) {
    console.error(error.message);
  res.status(500).json({ error: error.message });
  }
}); 

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});