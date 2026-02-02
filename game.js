const mapData = JSON.parse(sessionStorage.getItem("mapData"));
let divContainer = document.getElementById("debug");

divContainer.textContent = JSON.stringify(mapData);
