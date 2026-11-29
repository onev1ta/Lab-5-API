const form = document.querySelector("#country-form");
const country = document.querySelector("#country");
const countryName = document.querySelector("#country-name");
const capital = document.querySelector("#capital");
const region = document.querySelector("#region");


const subregion = document.querySelector("#subregion");
const population = document.querySelector("#population");

const currency = document.querySelector("#currency");

form.addEventListener("submit", function(event) {
    
    event.preventDefault();

    
    const selectedCountry = country.value;

    const url = "https://countries.dev/alpha/" + selectedCountry;
    countryName.textContent = "Loading...";

    
    fetch(url)
        
        .then(response => response.json())
        .then(data => {
            console.log(data);
            countryName.textContent = data.name;

            
            capital.textContent = data.capital;
            
            region.textContent = data.region;
            
            subregion.textContent = data.subregion;
            
            population.textContent = data.population.toLocaleString();
            
            currency.textContent = data.currencies[0].name + " (" + data.currencies[0].symbol + ")";
        })
        .catch(error => {
            console.error(error);
            countryName.textContent = "Unable to load country information.";
        });
});