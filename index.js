const FileButton = document.getElementById("getMapButton");
const fileInput = document.getElementById("fileInput");

FileButton.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  console.log(file.name);
});