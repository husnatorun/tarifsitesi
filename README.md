# BLM2537 Ağ Tabanlı Programlamaya Giriş - Dönem Projesi

Bu depo, BLM2537 Ağ Tabanlı Programlamaya Giriş dersi kapsamında geliştirilen **Yemek Tarifleri ** projesinin kaynak kodlarını ve haftalık ilerleme kayıtlarını içermektedir.

* **Öğrenci Adı Soyadı:** Hüsna Torun
* **Proje Konusu:** Yemek Tarifleri Portalı


---
# Yemek Tarifleri
Bu proje, BLM2537 Ağ Tabanlı Programlamaya Giriş dersi kapsamında geliştirilen dönem projesidir.

## Kurulum ve Çalıştırma
Projede sunucu veya veritabanı kullanılmadığı için ekstra bir kuruluma ihtiyaç yoktur. Projeyi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz:

1. Proje dosyalarını bilgisayarınıza indirin.
2. Klasörü **VS Code** ile açın.
3. Sol menüden `index.html` dosyasını seçin.
4. Dosyaya sağ tıklayıp **"Open with Live Server"** seçeneğine tıklayarak siteyi tarayıcınızda görüntüleyebilirsiniz.

## Drive Linki 
https://drive.google.com/drive/folders/1A7a-v1bSAYVwAhSOwPcI5jDtvfG_K24W


### Haftalık Geliştirme Özeti

* **Hafta 1:** Proje ana sayfası (`index.html`) iskeleti oluşturuldu, temel tasarım yapısı başlatıldı.
* **Hafta 2:** `menulerimiz.html` sayfası geliştirildi. HTML5 semantik etiketleri (`<main>`, `<section>`, `<ul>`, `<ol>`), yemek listesi tablosu (`colspan` kullanımı) ve harici stil dosyası (`stil.css` ile kutu modeli ve ortalama) projeye dahil edildi.
* **Hafta 3:** tarif-ekle formu ve sayfa baglantilari eklendi
* **Hafta 4:** Flexbox düzeni ve yeni logolar eklendi
* **Hafta 5:** Mobil uyum (Responsive tasarım) ve CSS Media Queries eklendi
* ### Hafta 6: JavaScript Temelleri ve DOM Manipülasyonu
Bu hafta projeye dinamik özellikler kazandırmak amacıyla JavaScript entegrasyonu yapılmıştır:
- **DOM Manipülasyonu:** Kullanıcı deneyimini artırmak için siteye "Karanlık Mod (Dark Mode)" özelliği eklendi. `classList.toggle` yöntemi kullanılarak sayfanın teması krem-bordo renk paletine uygun gece moduna geçirildi.
- **Event Listeners (Olay Dinleyicileri):** Buton tıklamaları `addEventListener` ile dinlenerek anlık sayfa değişimleri sağlandı.
- **Form Doğrulama (Validation):** Kullanıcının "Tarif Ekle" sayfasında boş form göndermesini engellemek için koşullu yapılar (`if/else`) kullanıldı. Hatalı işlemlerde `event.preventDefault()` ile sayfa yenilenmesi durdurularak kullanıcıya `alert` bildirimleri gösterildi.
- JS dosyası tüm HTML sayfalarına `defer` parametresi ile başarıyla bağlandı.
### Hafta 7: Veri Saklama (`localStorage`) ve Dinamik CRUD İşlemleri
Bu hafta projeye tarayıcı tabanlı kalıcı veri saklama özelliği kazandırılmış ve tarifler için tam CRUD (Oluşturma, Okuma, Güncelleme, Silme) yapısı kurulmuştur:
- **Kalıcı Karanlık Tema:** Kullanıcının tema tercihi `localStorage.setItem` ve `localStorage.getItem` metotlarıyla hafızaya kaydedilerek tüm sayfalar arasında korunması sağlandı.
- **Tarifler Sayfası (`tarifler.html`):** Eklenen tariflerin listelenmesi için yeni sayfa ve proje temasına uygun logo eklendi.
- **Tarif Kaydetme (Create):** `tarif-ekle.html` formundan alınan veriler benzersiz `id` (`Date.now()`) ile nesne haline getirilip `JSON.stringify` kullanılarak `localStorage`'a kaydedildi.
- **Dinamik Listeleme (Read):** `JSON.parse` ile okunan tarifler, `document.createElement` ve `forEach` döngüsü kullanılarak sayfada dinamik kartlar (`.kart`) halinde oluşturuldu.
- **Güncelleme ve Silme (Update / Delete):** Her tarif kartına `data-id` özelliğiyle bağlı **Düzenle** (`find` ve `prompt`) ve **Sil** (`filter`) butonları eklendi; yapılan değişikliklerin anlık olarak `localStorage`'a ve ekrana yansıması sağlandı.
- **Responsive Izgara Tasarımı:** CSS Grid (`grid-template-columns: repeat(2, 1fr)`) kullanılarak tarif kartlarının masaüstünde ikişer sütun, mobil cihazlarda tek sütun halinde hizalanması ve karanlık mod buton stilleri tamamlandı.

### Hafta 8: Anlık Arama, Çoklu Filtreleme ve Arayüz İyileştirmeleri
Bu hafta `tarifler.html` sayfasına etkileşimli arama ve filtreleme özellikleri eklenmiş, arayüz iyileştirmeleri tamamlanmıştır:
- **Anlık İsim Araması:** `#aramaKutusu` alanına bağlanan `input` olayı ile kullanıcı yazı yazdıkça büyük/küçük harf duyarsız (`toLowerCase`, `trim`, `includes`) anlık arama özelliği eklendi.
- **Çoklu Filtreleme:** Kategori (`#kategoriFiltre`), zorluk derecesi (`#zorlukFiltre`) ve sadece favoriler (`#favoriFiltre`) kontrolleri `change` olaylarıyla bağlanarak `filter()` metodu üzerinden tüm kriterlerin aynı anda birlikte çalışması sağlandı.
- **Dinamik Sayaç ve Boş Durum Mesajı:** Filtreleme sonucunda ekranda listelenen tarif sayısını anlık gösteren sayaç (`#tarifSayisi`) ve kriterlere uygun sonuç bulunamadığında kullanıcıyı bilgilendiren uyarı mesajı eklendi.
- **Filtreleri Temizle Butonu:** Tek tıkla tüm arama ve filtre seçimlerini varsayılan haline döndüren `#filtreTemizle` butonu oluşturuldu.
- **Arayüz ve Karanlık Mod Uyumu:** Filtre çubuğu Flexbox (`flex-wrap: wrap`) ile mobil uyumlu hale getirildi; sitenin bordo-krem renk paletine ve `body.karanlik` temasına uygun stiller tamamlandı.

### Hafta 9: Hakkımda Sayfası, Çapraz Tarayıcı & Mobil Testler ve Final Teslimi
Projenin son haftasında eksik sayfa tamamlanmış, test süreçleri yürütülmüş ve depo final teslimine hazır hale getirilmiştir:
- **Hakkımda Sayfası (`hakkimda.html`):** Proje planında yer alan geliştirici bilgileri, projenin amacı ve kullanılan teknolojiler mevcut kart tasarımı ve karanlık tema ile uyumlu şekilde eklendi; tüm sayfaların navigasyon menüsüne bağlantısı verildi.
- **Standart ve Hata Kontrolleri:** W3C resmi HTML/CSS doğrulayıcı servisleri güvenlik nedeniyle geçici olarak kapalı olduğu için tüm HTML, CSS ve JavaScript dosyaları VS Code *Problems* paneli ve tarayıcı *Console* ekranı üzerinden kontrol edilerek sıfır hata ile doğrulandı.
- **Çapraz Tarayıcı ve Mobil Uyumluluk Testleri:** Proje farklı tarayıcılarda ve geliştirici araçları (Device Toolbar) üzerinden mobil ekran boyutlarında test edilerek menü, filtre alanı ve kart ızgara yapısının sorunsuz çalıştığı onaylandı.
- **Son Teslim ve Dokümantasyon:** GitHub deposu düzenlendi, `README.md` dokümantasyonu tamamlandı ve nihai proje sunum videosu hazırlandı.
