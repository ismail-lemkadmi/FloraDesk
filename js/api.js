export async function getPlants() {
    const response = await fetch("./data/plants.json");
    if (!response.ok) {
    throw new Error("Erreur lors du chargement des plantes");
}
const plants = await response.json();
return plants;
}
export async function getCity(city){
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&countryCode=MA`)
    const data = await response.json()
    return data
}

export async function getWeather(latitude, longitude){
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`)
    const data = await response.json()
    return data
}
