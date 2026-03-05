const characters = ["Garfield", "Odie", "Nermal", "Pooky", "Jon"];

const selectBox = document.getElementById("character-select");
const imageBox = document.getElementById("character-image");

characters.forEach(character => {
    const option = document.createElement("option");
    option.value = character; 
    option.textContent = character;
    selectBox.appendChild(option);
});

imageBox.src = `images/${characters[0].toLowerCase()}.jpg`;
imageBox.alt = characters[0];

selectBox.addEventListener("change", function() {
    imageBox.src = `images/${this.value.toLowerCase()}.jpg`;
    imageBox.alt = this.value;
});