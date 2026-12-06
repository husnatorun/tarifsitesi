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
