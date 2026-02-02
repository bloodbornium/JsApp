const container = document.getElementById("mapContainer");



//dodawanie map załadowanych w assetach

//Czytanie jsona
let item;
async function loadJson(path) {
    let odpowiedz = await fetch(path);
    item = await odpowiedz.json();

}
async function main() {
    await loadJson("assets/demo1.json");
    addItem(
        item.title,
        item.cover_img,
        item.description
    );
    await loadJson("assets/demo2.json");
    addItem(
        item.title,
        item.cover_img,
        item.description
    );
    await loadJson("assets/demo3.json");
    addItem(
        item.title,
        item.cover_img,
        item.description
    );
}


main();


function addItem(title, img_link, desc) {
    let mapNode = document.createElement("div");
    let mapNodeText = document.createElement("h1");
    let mapNodeDesc = document.createElement("p");
    let mapNodeImg  = document.createElement("img");
    
    mapNodeDesc.textContent = desc;
    
    mapNodeText.textContent = title;
    mapNodeImg.src = img_link;
    mapNodeImg.width = 400;

    mapNode.appendChild(mapNodeText);
    mapNode.appendChild(mapNodeDesc);
    mapNode.appendChild(mapNodeImg);
    //kliknięcie
    mapNode.addEventListener("click",function(){
        window.location.href = "game.html";
        sessionStorage.setItem("mapData", JSON.stringify(item));
    })
    mapNode.classList.add("mapNode");

    container.appendChild(mapNode);
}