
import { getPlants } from "./api.js";

const plantsList = document.getElementById("plants-list");
const emptyMessage = document.getElementById("empty-message");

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

// Lancer l'affichage
displayPlants();
