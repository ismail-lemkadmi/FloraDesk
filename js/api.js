export async function getPlants() {
    const response = await fetch("./data/plants.json");
    if (!response.ok) {
    throw new Error("Erreur lors du chargement des plantes");
}
const plants = await response.json();
return plants;
}