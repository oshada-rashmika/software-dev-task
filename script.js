const characters = [
    //Garfield Characters
    { name: "Garfield", path: "images/garfield.jpg" },
    { name: "Odie", path: "images/odie.jpg" },
    { name: "Nermal", path: "images/nermal.jpg" },
    { name: "Pooky", path: "images/pooky.jpg" },
    { name: "Jon", path: "images/jon.jpg" },
    
    //Hunter x Hunter Characters
    { name: "Gon", path: "images/hxh/gon.jpg" },
    { name: "Killua", path: "images/hxh/killua.jpg" },
    { name: "Kurapika", path: "images/hxh/kurapika.jpg" },
    { name: "Leorio", path: "images/hxh/leorio.jpg" }
];

const selectBox = document.getElementById("character-select");
const imageBox = document.getElementById("character-image");

characters.forEach(char => {
    const option = document.createElement("option");
    option.value = char.path; 
    option.textContent = char.name;
    selectBox.appendChild(option);
});

imageBox.src = characters[0].path;
imageBox.alt = characters[0].name;

selectBox.addEventListener("change", function() {
    imageBox.src = this.value;
    imageBox.alt = this.options[this.selectedIndex].text; 
});