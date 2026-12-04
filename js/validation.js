
export function validatePlantName(name) {
    const regex = /^[A-Za-zÀ-ÿ\s]+$/;
    return regex.test(name.trim());
}

export function validateScientificName(name) {
    const regex = /^[A-Za-zÀ-ÿ\s]+$/;
    return regex.test(name.trim());
}

export function validateCategory(category) {
    const regex = /^[A-Za-zÀ-ÿ\s]+$/;
    return regex.test(category.trim());
}

export function validateExposure(exposure) {
    const regex = /^[A-Za-zÀ-ÿ\s-]+$/;
    return regex.test(exposure.trim());
}

export function validateQuantity(quantity) {
    const regex = /^\d+$/;
    return regex.test(quantity.trim());
}

export function validatePrice(price) {
    const regex = /^\d+(\.\d{1,2})?$/;
    return regex.test(price.trim());
}

export function validateImage(image) {
    const regex = /^https?:\/\/.+\.(jpg|jpeg|png|webp)$/i;
    return regex.test(image.trim());
}
