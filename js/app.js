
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

// Plants
let plants = [];
let editingPlantId = null;

const STORAGE_KEY = "floraDeskPlants";

const plantsList = document.getElementById("plants-list");
const emptyMessage = document.getElementById("empty-message");

// KPI
const totalPlants = document.getElementById("total-plants");
const totalQuantity = document.getElementById("total-quantity");
const totalValue = document.getElementById("total-value");

// Search and Filters
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");
const sortPlants = document.getElementById("sort-plants");

// Weather
const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city");
const weatherResult = document.getElementById("weather-result");
const weatherLoading = document.getElementById("weather-loading");
const weatherError = document.getElementById("weather-error");

// popup forum and his funnctions
const popup = document.getElementById("popup");
const addBtn = document.getElementById("add-plant-btn");
const enregistrer = document.getElementById("Enregistrer");
const cancelForm = document.getElementById("cancel-form");
const plantForm = document.getElementById("plant-form");
const formTitle = document.getElementById("form-title");

const plantName = document.getElementById("plant-name");
const scientificName = document.getElementById("scientific-name");
const plantCategory = document.getElementById("plant-category");
const plantExposure = document.getElementById("plant-exposure");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");

const nameError = document.getElementById("name-error");
const scientificNameError = document.getElementById("scientific-name-error");
const categoryError = document.getElementById("category-error");
const exposureError = document.getElementById("exposure-error");
const quantityError = document.getElementById("quantity-error");
const priceError = document.getElementById("price-error");
const imageError = document.getElementById("image-error");


// Save plants in localStorage
function savePlants() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
}


// Display KPI
function updateKPI() {
    const numberOfPlants = plants.length;

    const quantity = plants.reduce((total, plant) => {
        return total + Number(plant.quantite);
    }, 0);

    const value = plants.reduce((total, plant) => {
        return total + Number(plant.quantite) * Number(plant.prixUnitaire);
    }, 0);

    totalPlants.textContent = numberOfPlants;
    totalQuantity.textContent = quantity;
    totalValue.textContent = value.toFixed(2) + " DH";
}


// Display plants
function renderPlants() {
    plantsList.innerHTML = "";

    // Search
    let filteredPlants = plants.filter((plant) => {
        return plant.nom.toLowerCase().includes(searchInput.value.toLowerCase().trim());
    });

    // Filter by category
    if (categoryFilter.value !== "") {
        filteredPlants = filteredPlants.filter((plant) => {
            return plant.categorie === categoryFilter.value;
        });
    }

    // Sort plants
    if (sortPlants.value === "name-asc") {
        filteredPlants.sort((a, b) => {
            return a.nom.localeCompare(b.nom);
        });
    }

    if (sortPlants.value === "name-desc") {
        filteredPlants.sort((a, b) => {
            return b.nom.localeCompare(a.nom);
        });
    }

    if (sortPlants.value === "price-asc") {
        filteredPlants.sort((a, b) => {
            return Number(a.prixUnitaire) - Number(b.prixUnitaire);
        });
    }

    if (sortPlants.value === "price-desc") {
        filteredPlants.sort((a, b) => {
            return Number(b.prixUnitaire) - Number(a.prixUnitaire);
        });
    }

    if (sortPlants.value === "quantity") {
        filteredPlants.sort((a, b) => {
            return Number(b.quantite) - Number(a.quantite);
        });
    }

    // Vérifier si la liste est vide
    if (filteredPlants.length === 0) {
        emptyMessage.hidden = false;
        return;
    }

    emptyMessage.hidden = true;

    // Parcourir toutes les plantes
    filteredPlants.forEach((plant) => {

        // Créer une card
        const card = document.createElement("div");

        card.className = "plant-card";

        // Ajouter les informations et limage
        card.innerHTML = `
            <img
                src="${plant.image || ""}"
                alt="${plant.nom}"
                class="plant-image"
            >

            <h3>${plant.nom}</h3>

            <p>Nom scientifique : ${plant.nomScientifique || "Non renseigné"}</p>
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

        plantsList.appendChild(card);
    });
}


// Display plants and load data
async function displayPlants() {
    try {
        // Vider la liste avant l'affichage
        plantsList.innerHTML = "";

        // Charger les plantes
        const savedPlants = localStorage.getItem(STORAGE_KEY);

        if (savedPlants !== null) {
            plants = JSON.parse(savedPlants);
        } else {
            plants = await getPlants();
            savePlants();
        }

        // Vérifier si la liste est vide
        updateKPI();
        renderPlants();

    } catch (error) {
        console.error(error);
        plantsList.innerHTML = "";
        emptyMessage.hidden = true;
        plantsList.textContent =
            "Erreur lors du chargement des plantes.";
    }
}


// Search plants
searchInput.addEventListener("input", () => {
    renderPlants();
});


// Filter plants
categoryFilter.addEventListener("change", () => {
    renderPlants();
});


// Sort plants
sortPlants.addEventListener("change", () => {
    renderPlants();
});


// dyale Suppr Btn
plantsList.addEventListener("click", (event) => {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const plantId = button.dataset.id;

    // Delete plant
    if (button.classList.contains("delete-btn")) {

        const confirmDelete = confirm("Voulez-vous supprimer cette plante ?");

        if (!confirmDelete) {
            return;
        }

        plants = plants.filter((plant) => {
            return String(plant.id) !== plantId;
        });

        savePlants();
        updateKPI();
        renderPlants();
    }


    // Edit plant
    if (button.classList.contains("edit-btn")) {

        const plantToEdit = plants.find((plant) => {
            return String(plant.id) === plantId;
        });

        if (!plantToEdit) {
            return;
        }

        editingPlantId = plantId;

        plantName.value = plantToEdit.nom;
        scientificName.value = plantToEdit.nomScientifique || "";
        plantCategory.value = plantToEdit.categorie;
        plantExposure.value = plantToEdit.exposition;
        plantQuantity.value = plantToEdit.quantite;
        plantPrice.value = plantToEdit.prixUnitaire;
        plantImage.value = plantToEdit.image || "";

        formTitle.textContent = "Modifier une plante";
        enregistrer.textContent = "Modifier";

        popup.showModal();
    }
});


// Clear errors
function clearErrors() {
    nameError.textContent = "";
    scientificNameError.textContent = "";
    categoryError.textContent = "";
    exposureError.textContent = "";
    quantityError.textContent = "";
    priceError.textContent = "";
    imageError.textContent = "";
}


// Reset form
function resetForm() {
    plantForm.reset();
    clearErrors();

    editingPlantId = null;

    formTitle.textContent = "Ajouter une plante";
    enregistrer.textContent = "Enregistrer";
}


// popup forum and his funnctions
function openPopup() {

    addBtn.addEventListener("click", () => {
        resetForm();
        popup.showModal();
    });

    cancelForm.addEventListener("click", () => {
        popup.close();
        resetForm();
    });

    plantForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const plantName1 = plantName.value.trim();

        if (!validatePlantName(plantName1)) {
            nameError.textContent = "Veuillez saisir un nom de plante valide.";
            return;
        }
        nameError.textContent = "";

        const scientificName1 = scientificName.value.trim();

        if (scientificName1 !== "" && !validateScientificName(scientificName1)) {
            scientificNameError.textContent = "Veuillez saisir un nom scientifique valide.";
            return;
        }
        scientificNameError.textContent = "";

        const plantCategory1 = plantCategory.value;

        if (!validateCategory(plantCategory1)) {
            categoryError.textContent = "Veuillez sélectionner une catégorie valide.";
            return;
        }
        categoryError.textContent = "";

        const plantExposure1 = plantExposure.value;

        if (!validateExposure(plantExposure1)) {
            exposureError.textContent = "Veuillez sélectionner une exposition valide.";
            return;
        }
        exposureError.textContent = "";

        const plantQuantity1 = plantQuantity.value;

        if (!validateQuantity(plantQuantity1)) {
            quantityError.textContent = "Veuillez saisir une quantité valide.";
            return;
        }
        quantityError.textContent = "";

        const plantPrice1 = plantPrice.value;

        if (!validatePrice(plantPrice1)) {
            priceError.textContent = "Veuillez saisir un prix valide.";
            return;
        }
        priceError.textContent = "";

        const plantImage1 = plantImage.value.trim();

        if (plantImage1 !== "" && !validateImage(plantImage1)) {
            imageError.textContent = "Veuillez saisir une URL d'image valide.";
            return;
        }
        imageError.textContent = "";


        // Create new plant object
        const newPlant = {
            id: Date.now(),
            nom: plantName1,
            nomScientifique: scientificName1,
            categorie: plantCategory1,
            exposition: plantExposure1,
            quantite: Number(plantQuantity1),
            prixUnitaire: Number(plantPrice1),
            image: plantImage1
        };


        // Vérifier si on est en mode modification
        if (editingPlantId !== null) {

            plants = plants.map((plant) => {

                if (String(plant.id) === editingPlantId) {
                    return {
                        ...newPlant,
                        id: plant.id
                    };
                }

                return plant;
            });

        } else {

            // Ajouter une nouvelle plante
            plants.push(newPlant);
        }


        // Save and update the page
        savePlants();
        updateKPI();
        renderPlants();

        popup.close();
        resetForm();
    });
}

openPopup();


// met
async function displayWeather(city) {
    try {
        weatherLoading.hidden = false;
        weatherError.hidden = true;

        const cityData = await getCity(city);

        if (!cityData.results || cityData.results.length === 0) {
            throw new Error("Ville introuvable.");
        }

        const latitude = cityData.results[0].latitude;
        const longitude = cityData.results[0].longitude;

        const weatherData = await getWeather(latitude, longitude);

        const weather = weatherData.current;

        weatherResult.innerHTML = `
            <p>Température : ${weather.temperature_2m} °C</p>
            <p>Vent : ${weather.wind_speed_10m} km/h</p>
            <p>Précipitations : ${weather.precipitation} mm</p>
            <p>Conseil : ${weather.precipitation > 0
                ? "Pensez à protéger vos plantes de la pluie."
                : "Vérifiez l'humidité du sol de vos plantes."}
            </p>
        `;

        console.log(weatherData.current);

    } catch (error) {
        console.error(error);
        weatherError.textContent = error.message || "Erreur lors du chargement de la météo.";
        weatherError.hidden = false;

    } finally {
        weatherLoading.hidden = true;
    }
}

weatherForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        weatherError.textContent = "Veuillez saisir une ville.";
        weatherError.hidden = false;
        return;
    }

    displayWeather(city);
});


// Start application
displayPlants();
