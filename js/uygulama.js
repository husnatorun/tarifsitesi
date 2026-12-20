const temaDugmesi = document.querySelector("#tema");

if (localStorage.getItem("tema") === "karanlik") {
  document.body.classList.add("karanlik");
  if (temaDugmesi) {
    temaDugmesi.textContent = "Aydınlık";
  }
}

if (temaDugmesi) {
  temaDugmesi.addEventListener("click", function () {
    document.body.classList.toggle("karanlik");

    if (document.body.classList.contains("karanlik")) {
      localStorage.setItem("tema", "karanlik");
      temaDugmesi.textContent = "Aydınlık";
    } else {
      localStorage.setItem("tema", "aydinlik");
      temaDugmesi.textContent = "Karanlık";
    }
  });
}

const tarifFormu = document.querySelector("#tarifFormu");

if (tarifFormu) {
  tarifFormu.addEventListener("submit", function (event) {
    event.preventDefault();

    const tarifAdi = document.querySelector("#tarifAdi").value.trim();
    const sure = document.querySelector("#sure").value;
    const kategoriSelect = document.querySelector("#kategori");
    const kategori = kategoriSelect.options[kategoriSelect.selectedIndex].text;
    const zorluk = document.querySelector('input[name="zorluk"]:checked').value;
    const tarih = document.querySelector("#tarih").value;
    const favori = document.querySelector("#favori").checked;
    const malzemeler = document.querySelector("#malzemeler").value.trim();

    if (tarifAdi === "" || sure === "") {
      alert("Lütfen tarif adını ve süresini giriniz!");
      return;
    }

    const yeniTarif = {
      id: Date.now().toString(),
      ad: tarifAdi,
      sure: sure,
      kategori: kategori,
      zorluk: zorluk,
      tarih: tarih || new Date().toISOString().split("T")[0],
      favori: favori,
      malzemeler: malzemeler || "Belirtilmemiş"
    };

    let tarifler = JSON.parse(localStorage.getItem("tarifler")) || [];
    tarifler.push(yeniTarif);
    localStorage.setItem("tarifler", JSON.stringify(tarifler));

    alert("Tarif başarıyla kaydedildi!");
    tarifFormu.reset();
  });
}

const tarifListesi = document.querySelector("#tarifListesi");
const aramaKutusu = document.querySelector("#aramaKutusu");
const kategoriFiltre = document.querySelector("#kategoriFiltre");
const zorlukFiltre = document.querySelector("#zorlukFiltre");
const favoriFiltre = document.querySelector("#favoriFiltre");
const filtreTemizle = document.querySelector("#filtreTemizle");
const tarifSayisi = document.querySelector("#tarifSayisi");

function tarifleriGoster() {
  if (!tarifListesi) return;

  const tarifler = JSON.parse(localStorage.getItem("tarifler")) || [];

  const arananKelime = aramaKutusu ? aramaKutusu.value.toLowerCase().trim() : "";
  const secilenKategori = kategoriFiltre ? kategoriFiltre.value : "hepsi";
  const secilenZorluk = zorlukFiltre ? zorlukFiltre.value : "hepsi";
  const sadeceFavori = favoriFiltre ? favoriFiltre.checked : false;

  const filtrelenenTarifler = tarifler.filter(function (tarif) {
    const isimUyuyor = tarif.ad.toLowerCase().includes(arananKelime);
    const kategoriUyuyor = secilenKategori === "hepsi" || tarif.kategori === secilenKategori;
    const zorlukUyuyor = secilenZorluk === "hepsi" || tarif.zorluk === secilenZorluk;
    const favoriUyuyor = !sadeceFavori || tarif.favori === true;

    return isimUyuyor && kategoriUyuyor && zorlukUyuyor && favoriUyuyor;
  });

  if (tarifSayisi) {
    tarifSayisi.textContent = "Gösterilen tarif sayısı: " + filtrelenenTarifler.length;
  }

  tarifListesi.innerHTML = "";

  if (tarifler.length === 0) {
    tarifListesi.innerHTML = "<p>Henüz eklenmiş bir tarif yok. Tarif Ekle sayfasından ilk tarifinizi ekleyebilirsiniz.</p>";
    return;
  }

  if (filtrelenenTarifler.length === 0) {
    tarifListesi.innerHTML = "<p>Aradığınız kriterlere uygun tarif bulunamadı.</p>";
    return;
  }

  filtrelenenTarifler.forEach(function (tarif) {
    const kart = document.createElement("div");
    kart.classList.add("kart");

    const favoriMetni = tarif.favori ? "⭐ Favori" : "";

    kart.innerHTML = `
      <h3>${tarif.ad} ${favoriMetni}</h3>
      <p><strong>Kategori:</strong> ${tarif.kategori}</p>
      <p><strong>Süre:</strong> ${tarif.sure} dk | <strong>Zorluk:</strong> ${tarif.zorluk}</p>
      <p><strong>Tarih:</strong> ${tarif.tarih}</p>
      <p><strong>Malzemeler ve Tarif:</strong><br>${tarif.malzemeler}</p>
      <div class="kart-butonlar">
        <button class="duzenle-btn" data-id="${tarif.id}">Düzenle</button>
        <button class="sil-btn" data-id="${tarif.id}">Sil</button>
      </div>
    `;

    tarifListesi.appendChild(kart);
  });

  const silButonlari = document.querySelectorAll(".sil-btn");
  silButonlari.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const silinecekId = btn.getAttribute("data-id");
      let tarifler = JSON.parse(localStorage.getItem("tarifler")) || [];
      tarifler = tarifler.filter(function (t) {
        return t.id !== silinecekId;
      });
      localStorage.setItem("tarifler", JSON.stringify(tarifler));
      tarifleriGoster();
    });
  });

  const duzenleButonlari = document.querySelectorAll(".duzenle-btn");
  duzenleButonlari.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const duzenlenecekId = btn.getAttribute("data-id");
      let tarifler = JSON.parse(localStorage.getItem("tarifler")) || [];
      const tarif = tarifler.find(function (t) {
        return t.id === duzenlenecekId;
      });

      if (tarif) {
        const yeniAd = prompt("Yeni tarif adı:", tarif.ad);
        const yeniSure = prompt("Yeni hazırlık süresi (dk):", tarif.sure);
        const yeniMalzemeler = prompt("Yeni malzemeler ve tarif:", tarif.malzemeler);

        if (yeniAd !== null && yeniAd.trim() !== "") tarif.ad = yeniAd.trim();
        if (yeniSure !== null && yeniSure.trim() !== "") tarif.sure = yeniSure.trim();
        if (yeniMalzemeler !== null && yeniMalzemeler.trim() !== "") tarif.malzemeler = yeniMalzemeler.trim();

        localStorage.setItem("tarifler", JSON.stringify(tarifler));
        tarifleriGoster();
      }
    });
  });
}

if (aramaKutusu) {
  aramaKutusu.addEventListener("input", tarifleriGoster);
}

if (kategoriFiltre) {
  kategoriFiltre.addEventListener("change", tarifleriGoster);
}

if (zorlukFiltre) {
  zorlukFiltre.addEventListener("change", tarifleriGoster);
}

if (favoriFiltre) {
  favoriFiltre.addEventListener("change", tarifleriGoster);
}

if (filtreTemizle) {
  filtreTemizle.addEventListener("click", function () {
    aramaKutusu.value = "";
    kategoriFiltre.value = "hepsi";
    zorlukFiltre.value = "hepsi";
    favoriFiltre.checked = false;
    tarifleriGoster();
  });
}

tarifleriGoster();

