
import { getPlants, getCity, getWeather } from "./api.js";
import {
    validatePlantName,
    validateScientificName,
    validateCategory,
    validateExposure,
    validateQuantity,
    validatePrice,
    validateImage
} from "./validation.js";





const plantsList = document.getElementById("plants-list");
const emptyMessage = document.getElementById("empty-message");
const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city");
const weatherResult =document.getElementById("weather-result");

async function displayPlants() {
    try {
        // Vider la liste avant l'affichage
        plantsList.innerHTML = "";

        // Charger les plantes
        const plants = await getPlants();

        // Vérifier si la liste est vide
        if (plants.length === 0) {
            emptyMessage.hidden = false;
            return;
        }

        emptyMessage.hidden = true;

        // Parcourir toutes les plantes
        plants.forEach((plant) => {
            // Créer une card
            const card = document.createElement("div");

            card.className = "plant-card";

            // Ajouter les informations et limage
            card.innerHTML = `
                <img
                    src="${plant.image}"
                    alt="${plant.nom}"
                    class="plant-image"
                >

                <h3>${plant.nom}</h3>
                <p>Catégorie : ${plant.categorie}</p>
                <p>Exposition : ${plant.exposition}</p>
                <p>Quantité : ${plant.quantite}</p>
                <p>Prix : ${plant.prixUnitaire} DH</p>
            <button class="edit-btn" data-id="${plant.id}">
    Modifier
</button>

<button class="delete-btn" data-id="${plant.id}">
    Supprimer
</button>     
                `;

            // Ajouter la card dans la liste
            plantsList.appendChild(card);
        });

    } catch (error) {
        console.error(error);

        plantsList.innerHTML = "";
        emptyMessage.hidden = true;

        plantsList.textContent =
            "Erreur lors du chargement des plantes.";
    }
}
// dyale Suppr Btn 
const deleteButtons = document.querySelectorAll(".delete-btn");

deleteButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const plantId = button.dataset.id;

        console.log(plantId);
    });
});
displayPlants();

// met
async function displayWeather(city) {
    const cityData = await getCity(city)
    const latitude =  cityData.results[0].latitude
    const longitude = cityData.results[0].longitude
    const weatherData = await getWeather(latitude, longitude)
    
    const weather = weatherData.current
    weatherResult.innerHTML = `
                    <p>Température : ${weather.temperature_2m} °C</p>
                    <p>Vent : ${weather.wind_speed_10m} km/h</p>
                    <p>Précipitations : ${weather.precipitation} mm</p>
                    <p>Conseil : </p> `
                    console.log(weatherData.current);
}


weatherForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const city = cityInput.value.trim()
        displayWeather(city)
} )


// popup forum and his funnctions 

const popup = document.getElementById("popup") // forum plants "dialog"
const addBtn = document.getElementById("add-plant-btn")  // ajouter bottun 
const enregistrer = document.getElementById("Enregistrer") // button ENREGISTRER
const cancelForm = document.getElementById("cancel-form") // anuuler button 
const plantForm = document.getElementById("plant-form") // forum in the dialog 
const plantName = document.getElementById("plant-name") // plants name 
const  scientificName = document.getElementById("scientific-name") // input name scientifique  
const  plantCategory = document.getElementById("plant-category") // select-tag plant-category 
const plantExposure = document.getElementById("plant-exposure") //   select-tag plant-exposure
const plantQuantity = document.getElementById("plant-quantity") //  input quantity
const plantPrice = document.getElementById("plant-price") // input plant price 
const plantImage = document.getElementById("plant-image") // input image URL 
const nameError = document.getElementById("name-error");
const scientificNameError = document.getElementById("scientific-name-error");
const categoryError = document.getElementById("category-error");
const exposureError = document.getElementById("exposure-error");
const quantityError = document.getElementById("quantity-error");
const priceError = document.getElementById("price-error");
const imageError = document.getElementById("image-error");

function openPopup(){
    addBtn.addEventListener('click',() =>{
        popup.showModal()
       // console.log();
        
    } )
   cancelForm.addEventListener('click', () =>{
    popup.close()
   }) 
   plantForm.addEventListener('submit', (e) =>{
        e.preventDefault()
        //console.log(plantForm);
      const plantName1 = plantName.value 
      if (!validatePlantName(plantName1)) {
    nameError.textContent = "Veuillez saisir un nom de plante valide.";
    return;
}
nameError.textContent = "";

    const scientificName1 = scientificName.value
    if (!validateScientificName(scientificName1)) {
    scientificNameError.textContent = "Veuillez saisir un nom scientifique valide.";
    return;
}
scientificNameError.textContent = "";

    const plantCategory1 = plantCategory.value
    if (!validateCategory(plantCategory1)) {
    categoryError.textContent = "Veuillez sélectionner une catégorie valide.";
    return;
}
categoryError.textContent = "";

    const plantExposure1 = plantExposure.value
    if (!validateExposure(plantExposure1)) {
    exposureError.textContent = "Veuillez sélectionner une exposition valide.";
    return;
}
exposureError.textContent = "";

    const plantQuantity1 = plantQuantity.value
   if (!validateQuantity(plantQuantity1)) {
    quantityError.textContent = "Veuillez saisir une quantité valide.";
    return;
}
quantityError.textContent = "";

    const plantPrice1 = plantPrice.value 
   if (!validatePrice(plantPrice1)) {
    priceError.textContent = "Veuillez saisir un prix valide.";
    return;
}
priceError.textContent = "";
    const plantImage1 = plantImage.value 
       if (plantImage1.trim() !== "" && !validateImage(plantImage1)) {
    imageError.textContent = "Veuillez saisir une URL d'image valide.";
    return;
}
imageError.textContent = "";
   })


}
openPopup()







