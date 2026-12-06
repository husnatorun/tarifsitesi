const temaDugmesi = document.querySelector("#tema");

temaDugmesi.addEventListener("click", function () {
  document.body.classList.toggle("karanlik");

  if (document.body.classList.contains("karanlik")) {
    temaDugmesi.textContent = "Aydınlık";
  } else {
    temaDugmesi.textContent = "Karanlık";
  }
});

const ekleDugmesi = document.querySelector("#ekleDugmesi");
const tarifAdi = document.querySelector("#tarifAdi");

ekleDugmesi.addEventListener("click", function (event) {
  if (tarifAdi.value === "") {
    event.preventDefault(); 
    alert("Lütfen bir tarif adı giriniz!");
  } else {
    event.preventDefault();
    alert("Tarif başarıyla eklendi!");
    tarifAdi.value = ""; 
  }
});