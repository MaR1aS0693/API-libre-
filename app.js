const dogImage = document.getElementById("dogImage");
const breedName = document.getElementById("breedName");
const btnRandom = document.getElementById("btnRandom");
const btnBreed = document.getElementById("btnBreed");
const breedSelect = document.getElementById("breedSelect");


// Cargar imagen aleatoria
const cargarImagenRandom = () => {
    fetch("https://dog.ceo/api/breeds/image/random")
        .then(res => res.json())
        .then(data => {
            dogImage.src = data.message;
            breedName.textContent = "Perrito aleatorio 🐾";
        });
};


// Cargar lista de razas
const cargarRazas = () => {
    fetch("https://dog.ceo/api/breeds/list/all")
        .then(res => res.json())
        .then(data => {
            const razas = Object.keys(data.message);

            razas.forEach(raza => {
                const option = document.createElement("option");
                option.value = raza;
                option.textContent = raza.charAt(0).toUpperCase() + raza.slice(1);
                breedSelect.appendChild(option);
            });
        });
};


// Mostrar imagen por raza
const cargarImagenPorRaza = () => {
    const raza = breedSelect.value;

    if (!raza) {
        alert("Selecciona una raza primero 🐕");
        return;
    }

    fetch(`https://dog.ceo/api/breed/${raza}/images/random`)
        .then(res => res.json())
        .then(data => {
            dogImage.src = data.message;
            breedName.textContent = `Raza: ${raza}`;
        });
};


btnRandom.addEventListener("click", cargarImagenRandom);
btnBreed.addEventListener("click", cargarImagenPorRaza);


cargarRazas();
cargarImagenRandom();